/**
 * Kinesphere website enquiries → Google Sheet + email notification.
 *
 * Paste this whole file into the Sheet's Extensions → Apps Script editor
 * (replacing the starter code), run `setup` once, then deploy as a web app.
 * Step-by-step instructions: integrations/google-sheets/README.md.
 *
 * Settings live in Project Settings → Script Properties, so they can change
 * without touching this code or redeploying:
 *   NOTIFY_EMAIL  who gets the notification emails (comma-separate several)
 */

const TIME_ZONE = "Asia/Kolkata";
const STATUSES = ["New", "Contacted", "Booked", "Closed"];
/** Written into the Sheet for any question the visitor left blank. */
const BLANK = "NA";
const STATUS_COLOURS = { New: "#fde68a", Contacted: "#bfdbfe", Booked: "#bbf7d0", Closed: "#e5e7eb" };
const MAX_FIELD = 2000;
/** Most submissions accepted per minute across the whole site (spam brake). */
const MAX_PER_MINUTE = 20;

/** One tab per website form. Each field: [key sent by the website, column title]. */
const FORMS = {
  booking: {
    tab: "Bookings",
    label: "Booking request",
    required: ["name", "phone"],
    fields: [
      ["service", "Service"],
      ["location", "Location"],
      ["date", "Preferred date"],
      ["time", "Preferred time"],
      ["name", "Name"],
      ["phone", "Mobile"],
      ["email", "Email"],
      ["contactBy", "Confirm by"],
      ["notes", "Customer note"],
    ],
    subject: (f) => `New booking request: ${f.name} · ${f.service} · ${f.date} ${f.time}`,
  },
  contact: {
    tab: "Contact",
    label: "Contact enquiry",
    required: ["name"],
    fields: [
      ["topic", "Topic"],
      ["name", "Name"],
      ["phone", "Phone"],
      ["email", "Email"],
      ["reply", "Reply by"],
      ["message", "Message"],
    ],
    subject: (f) => `New enquiry: ${f.name} · ${f.topic} · reply by ${f.reply || "any"}`,
  },
  business: {
    tab: "Business",
    label: "For Business enquiry",
    required: ["name", "company", "email"],
    fields: [
      ["company", "Company"],
      ["name", "Name"],
      ["email", "Work email"],
      ["phone", "Phone"],
      ["size", "Team size"],
      ["interest", "Interested in"],
      ["notes", "Notes"],
    ],
    subject: (f) => `New business enquiry: ${f.company} (${f.name})`,
  },
  forgood: {
    tab: "For Good",
    label: "Kinesphere for Good application",
    required: ["role", "name", "email", "phone"],
    fields: [
      ["role", "Applying as"],
      ["name", "Name"],
      ["email", "Email"],
      ["phone", "Phone"],
      ["age", "Age"],
      ["sport", "Sport"],
      ["level", "Level"],
      ["sponsorType", "Sponsor type"],
      ["company", "Organisation"],
      ["budget", "Monthly budget"],
      ["profession", "Profession"],
      ["availability", "Availability"],
      ["hours", "Hours / week"],
      ["support", "Support / expertise"],
      ["message", "Story / motivation"],
      ["link", "Work link"],
      ["social", "Social links"],
      ["cvLink", "CV / profile (Drive link)"],
    ],
    subject: (f) => `New For Good application (${f.role}): ${f.name}`,
  },
};

/* ------------------------------------------------------------ web app */

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const cfg = FORMS[body.form];
    if (!cfg) return reply({ ok: false, error: "unknown_form" });

    // Spam trap filled in: answer like a success so the bot moves on.
    if (body.hp) return reply({ ok: true });
    if (!underRateLimit()) return reply({ ok: false, error: "busy" });

    const f = {};
    const input = body.fields || {};
    cfg.fields.forEach(([key]) => (f[key] = clean(input[key])));

    const missing = cfg.required.filter((k) => !f[k]);
    if (missing.length || (!f.phone && !f.email)) return reply({ ok: false, error: "missing_fields" });

    const received = new Date();
    const sheet = ensureTab(SpreadsheetApp.getActive(), cfg);
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    let row;
    try {
      sheet.appendRow([received, "New", ...cfg.fields.map(([key]) => sheetSafe(f[key]) || BLANK), "", clean(body.page)]);
      row = sheet.getLastRow();
    } finally {
      lock.releaseLock();
    }

    // The enquiry is saved; a failed email must not turn that into an error.
    try {
      notify(cfg, f, received, sheet, row);
    } catch (err) {
      console.error("Notification email failed", err);
    }
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: "server" });
  }
}

/** Visiting the web-app URL in a browser shows this, handy to check it's live. */
function doGet() {
  return reply({ ok: true, service: "Kinesphere enquiries" });
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* ------------------------------------------------------------- helpers */

function clean(v) {
  return String(v == null ? "" : v)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, MAX_FIELD);
}

/** Stops typed text like "=HYPERLINK(...)" running as a formula in the Sheet.
    The leading apostrophe is hidden by Sheets, so "+91…" still reads normally. */
function sheetSafe(v) {
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function underRateLimit() {
  const cache = CacheService.getScriptCache();
  const key = "rate_" + Math.floor(Date.now() / 60000);
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    const n = Number(cache.get(key) || 0) + 1;
    cache.put(key, String(n), 120);
    return n <= MAX_PER_MINUTE;
  } finally {
    lock.releaseLock();
  }
}

function notify(cfg, f, received, sheet, row) {
  const to = PropertiesService.getScriptProperties().getProperty("NOTIFY_EMAIL");
  if (!to) throw new Error("NOTIFY_EMAIL script property is not set");

  const when = Utilities.formatDate(received, TIME_ZONE, "EEE d MMM yyyy, h:mm a");
  const link = `${sheet.getParent().getUrl()}#gid=${sheet.getSheetId()}&range=A${row}`;
  const rows = cfg.fields.filter(([key]) => f[key]);
  // Name, phone and email are shown up top; everything else goes in the table.
  const details = rows.filter(([key]) => !["name", "phone", "email"].includes(key));

  const phoneDigits = String(f.phone || "").replace(/\D/g, "");
  const waNumber = phoneDigits.length === 10 ? "91" + phoneDigits : phoneDigits.length >= 11 ? phoneDigits : "";
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email);

  const NAVY = "#080D14";
  const LIME = "#B2F52D";
  const MUTED = "#7a8594";
  const button = (href, label, bg, fg) =>
    `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:10px 18px;border-radius:999px;` +
    `background:${bg};color:${fg};font-size:13px;font-weight:bold;text-decoration:none">${esc(label)}</a>`;
  const contactLine = (label, inner) =>
    `<div style="margin:2px 0;font-size:14px;color:${NAVY}"><span style="display:inline-block;width:56px;color:${MUTED};font-size:12px">${label}</span>${inner}</div>`;

  const contact =
    (f.phone
      ? contactLine(
          "Phone",
          waNumber
            ? `<a href="tel:+${esc(waNumber)}" style="color:${NAVY};font-weight:bold;text-decoration:none">${esc(f.phone)}</a>`
            : `<b>${esc(f.phone)}</b>`,
        )
      : "") +
    (hasEmail
      ? contactLine("Email", `<a href="mailto:${esc(f.email)}" style="color:${NAVY};font-weight:bold;text-decoration:none">${esc(f.email)}</a>`)
      : f.email
        ? contactLine("Email", `<b>${esc(f.email)}</b>`)
        : "");

  const actions =
    (waNumber ? button(`https://wa.me/${waNumber}`, "Reply on WhatsApp", LIME, NAVY) : "") +
    (hasEmail ? button(`mailto:${f.email}`, "Reply by email", NAVY, "#ffffff") : "");

  const detailRows = details
    .map(([key, title], i) => {
      const isLink = (key === "cvLink" || key === "link") && /^https:\/\//.test(f[key]);
      const val = isLink ? `<a href="${esc(f[key])}" style="color:#0B3D91">${esc(f[key])}</a>` : esc(f[key]).replace(/\n/g, "<br>");
      const bg = i % 2 ? "#ffffff" : "#f6f8fa";
      return (
        `<tr><td style="padding:10px 12px;background:${bg};width:34%;vertical-align:top;font-size:12px;color:${MUTED}">${esc(title)}</td>` +
        `<td style="padding:10px 12px;background:${bg};vertical-align:top;font-size:14px;color:${NAVY};line-height:1.5">${val}</td></tr>`
      );
    })
    .join("");

  const html =
    `<div style="background:#eef1f4;padding:24px 12px;font-family:Arial,Helvetica,sans-serif">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e1e6ec;border-radius:14px;overflow:hidden">` +
    // header band
    `<tr><td style="background:${NAVY};padding:16px 24px">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>` +
    `<td style="color:#ffffff;font-size:13px;font-weight:bold;letter-spacing:4px">KINESPHERE</td>` +
    `<td align="right"><span style="display:inline-block;background:${LIME};color:${NAVY};font-size:11px;font-weight:bold;padding:4px 10px;border-radius:999px">${esc(cfg.label)}</span></td>` +
    `</tr></table></td></tr>` +
    // who + how to reach them
    `<tr><td style="padding:22px 24px 8px">` +
    `<div style="font-size:12px;color:${MUTED}">${esc(when)}</div>` +
    `<div style="font-size:22px;font-weight:bold;color:${NAVY};margin:4px 0 12px">${esc(f.name || f.company || "New enquiry")}</div>` +
    contact +
    `<div style="margin-top:14px">${actions}</div>` +
    `</td></tr>` +
    // details
    (detailRows
      ? `<tr><td style="padding:4px 24px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e1e6ec;border-radius:8px;border-collapse:separate;overflow:hidden">${detailRows}</table></td></tr>`
      : "") +
    // footer
    `<tr><td style="padding:12px 24px 24px">` +
    button(link, "Open in the Sheet", "#ffffff", NAVY).replace("border-radius:999px;", "border-radius:999px;border:1px solid #cfd6de;") +
    `<div style="font-size:12px;color:${MUTED};margin-top:4px">Set the Status to Contacted, Booked or Closed once you have replied.</div>` +
    `</td></tr></table></div>`;
  const text =
    `${cfg.label} · ${when}\n\n` + rows.map(([key, title]) => `${title}: ${f[key]}`).join("\n") + `\n\nSheet: ${link}`;

  const msg = {
    to,
    // The time makes every subject unique, so Gmail shows each enquiry as its
    // own email instead of tucking it into an earlier conversation.
    subject: `${cfg.subject(f)} · ${Utilities.formatDate(received, TIME_ZONE, "d MMM, h:mm:ss a")}`
      .replace(/\s+/g, " ")
      .slice(0, 200),
    body: text,
    htmlBody: html,
    name: "Kinesphere website",
  };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) msg.replyTo = f.email;
  MailApp.sendEmail(msg);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

/* ---------------------------------------------------------------- setup */

/** Creates the four tabs, or refreshes their header row after a column is
    renamed in FORMS below. Safe to run again: data rows are never touched. */
function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone(TIME_ZONE);
  Object.keys(FORMS).forEach((k) => {
    const sheet = ensureTab(ss, FORMS[k]);
    const headers = headersFor(FORMS[k]);
    const current = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
    if (current.join("|") !== headers.join("|")) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      console.log(`Updated column titles on "${FORMS[k].tab}".`);
    }
  });

  const starter = ss.getSheetByName("Sheet1");
  if (starter && ss.getSheets().length > 1 && starter.getLastRow() === 0) ss.deleteSheet(starter);

  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty("NOTIFY_EMAIL")) {
    console.warn("Add the NOTIFY_EMAIL script property (Project Settings → Script Properties).");
  }
  console.log("Setup done.");
}

function headersFor(cfg) {
  return ["Received", "Status", ...cfg.fields.map(([, title]) => title), "Team notes", "Page"];
}

function ensureTab(ss, cfg) {
  let sheet = ss.getSheetByName(cfg.tab);
  if (sheet) return sheet;

  sheet = ss.insertSheet(cfg.tab);
  const headers = headersFor(cfg);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold").setBackground("#0b1533").setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  sheet.getRange("A:A").setNumberFormat("ddd d mmm yyyy, h:mm am/pm");
  sheet.setColumnWidth(1, 190);
  sheet.setColumnWidths(3, headers.length - 2, 160);
  sheet.getRange(2, 1, sheet.getMaxRows() - 1, headers.length).setWrap(true).setVerticalAlignment("top");

  const status = sheet.getRange("B2:B");
  status.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build());
  sheet.setConditionalFormatRules(
    STATUSES.map((s) =>
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(s).setBackground(STATUS_COLOURS[s]).setRanges([status]).build(),
    ),
  );
  return sheet;
}

/** One-off tidy-up: writes NA into blank answer cells of rows already in the
    Sheet (new rows get NA automatically). Leaves Status, Team notes and Page
    alone. Safe to run more than once. */
function fillBlanksWithNA() {
  const ss = SpreadsheetApp.getActive();
  Object.keys(FORMS).forEach((k) => {
    const cfg = FORMS[k];
    const sheet = ss.getSheetByName(cfg.tab);
    if (!sheet || sheet.getLastRow() < 2) return;
    // Answer columns start at C (after Received and Status).
    const range = sheet.getRange(2, 3, sheet.getLastRow() - 1, cfg.fields.length);
    let filled = 0;
    const values = range.getValues().map((row) =>
      row.map((v) => {
        if (v === "" || v === null) {
          filled++;
          return BLANK;
        }
        return v;
      }),
    );
    if (filled) range.setValues(values);
    console.log(`${cfg.tab}: filled ${filled} blank cell(s) with ${BLANK}.`);
  });
}

/** Run from the editor to check the whole path: adds a test row to Contact
    and sends a test email. Delete the row afterwards. */
function sendTestEnquiry() {
  const res = doPost({
    postData: {
      contents: JSON.stringify({
        form: "contact",
        fields: { topic: "Test", name: "Test from setup", email: "test@example.com", reply: "Email", message: "If you can read this, it works." },
        page: "/test",
      }),
    },
  });
  console.log(res.getContent());
}
