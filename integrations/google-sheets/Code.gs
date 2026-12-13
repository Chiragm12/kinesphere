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
/** Logo shown at the top of the notification email. It is served from the
    website's public folder (public/email-logo.png); when the site moves to
    www.kinesphere.in, change the domain here and publish a new version. */
const LOGO_URL = "https://kinesphere.vercel.app/email-logo.png";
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
  // The appointment date and time get their own highlighted card (below).
  const details = rows.filter(([key]) => !["name", "phone", "email", "date", "time"].includes(key));

  const phoneDigits = String(f.phone || "").replace(/\D/g, "");
  const waNumber = phoneDigits.length === 10 ? "91" + phoneDigits : phoneDigits.length >= 11 ? phoneDigits : "";
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email);

  const INK = "#14181f";
  const MUTED = "#6b7280";
  const LINE = "#e8eaed";
  const LIME = "#B2F52D";
  const NAVY = "#080D14";
  const SANS = "-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
  const SERIF = "Georgia,'Times New Roman',serif";
  // Links keep the ink colour and no underline, so numbers and addresses read as plain text.
  const plain = `color:${INK};text-decoration:none`;

  // "98765 43210" or "+919876543210" -> "+91 98765 43210".
  const p10 = phoneDigits.length === 12 && phoneDigits.startsWith("91") ? phoneDigits.slice(2) : phoneDigits;
  const phoneShown = p10.length === 10 ? `+91 ${p10.slice(0, 5)} ${p10.slice(5)}` : f.phone;

  const contactCell = (label, inner) =>
    `<div style="display:inline-block;vertical-align:top;margin:0 32px 10px 0;white-space:nowrap"><div style="font-size:12px;color:${MUTED}">${label}</div>` +
    `<div style="font-size:16px;margin-top:3px">${inner}</div></div>`;
  const contact =
    f.phone || f.email
      ? `<div style="margin:18px 0 0">` +
        (f.phone
          ? contactCell("Phone", waNumber ? `<a href="tel:+${esc(waNumber)}" style="${plain}">${esc(phoneShown)}</a>` : esc(phoneShown))
          : "") +
        (f.email
          ? contactCell("Email", hasEmail ? `<a href="mailto:${esc(f.email)}" style="${plain}">${esc(f.email)}</a>` : esc(f.email))
          : "") +
        `</div>`
      : "";

  // The date and time the visitor asked for (booking form): the first thing you read.
  const slotCell = (label, value) =>
    `<div style="display:inline-block;vertical-align:top;margin:0 30px 12px 0;white-space:nowrap"><div style="font-size:12px;color:#55631f">${label}</div>` +
    `<div style="font-family:${SERIF};font-size:23px;line-height:1.2;margin-top:4px">${esc(value)}</div></div>`;
  const slot =
    f.date || f.time
      ? `<div style="margin:26px 0 0;padding:16px 8px 4px 20px;background:#f5f9e8;border-left:5px solid ${LIME};border-radius:0 8px 8px 0">` +
        (f.date ? slotCell("Preferred date", f.date) : "") +
        (f.time ? slotCell("Preferred time", f.time) : "") +
        `</div>`
      : "";

  // The visitor's own words get a quote block instead of a table row.
  const quoteKey = ["message", "notes"].find((k) => f[k]);
  const quote = quoteKey
    ? `<div style="margin:26px 0 0;padding:2px 0 2px 18px;border-left:3px solid #d9dde2">` +
      `<div style="font-size:12px;color:${MUTED};margin-bottom:6px">${esc(cfg.fields.find(([k]) => k === quoteKey)[1])}</div>` +
      `<div style="font-family:${SERIF};font-size:17px;line-height:1.55">${esc(f[quoteKey]).replace(/\n/g, "<br>")}</div></div>`
    : "";

  // Details as a tidy spec sheet: tinted label column, hairline rows, rounded frame.
  const shown = details.filter(([key]) => key !== quoteKey);
  const detailRows = shown
    .map(([key, title], i) => {
      const isLink = (key === "cvLink" || key === "link") && /^https:\/\//.test(f[key]);
      const val = isLink ? `<a href="${esc(f[key])}" style="color:#0B3D91;text-decoration:none">${esc(f[key])}</a>` : esc(f[key]).replace(/\n/g, "<br>");
      const rule = i < shown.length - 1 ? `border-bottom:1px solid ${LINE};` : "";
      return (
        `<tr><td valign="top" style="width:36%;padding:13px 16px;background:#f7f8fa;${rule}font-size:13px;line-height:20px;color:${MUTED}">${esc(title)}</td>` +
        `<td valign="top" style="padding:13px 16px;${rule}font-size:15px;line-height:20px;color:${INK}">${val}</td></tr>`
      );
    })
    .join("");

  const btn = (href, label, primary) =>
    `<a href="${esc(href)}" style="display:inline-block;margin:0 10px 10px 0;padding:12px 22px;border-radius:8px;font-size:14px;font-weight:500;text-decoration:none;` +
    (primary ? `background:${NAVY};color:#ffffff;border:1px solid ${NAVY}` : `background:#ffffff;color:${NAVY};border:1px solid #cdd3da`) +
    `">${esc(label)}</a>`;
  const buttons =
    (waNumber ? btn(`https://wa.me/${waNumber}`, "Reply on WhatsApp", true) : "") +
    (hasEmail ? btn(`mailto:${f.email}`, "Reply by email", !waNumber) : "");

  const html =
    `<div style="background:#f2f4f0;padding:28px 12px;font-family:${SANS};color:${INK}">` +
    `<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e1e5df;border-top:5px solid ${LIME};border-radius:12px">` +
    `<div style="padding:30px 28px 32px">` +
    `<img src="${esc(LOGO_URL)}" width="165" alt="KINESPHERE" style="display:block;border:0;height:auto;margin:0 0 26px">` +
    `<div style="font-size:13px;color:${MUTED}">${esc(cfg.label)} &middot; received ${esc(when)}</div>` +
    `<div style="font-family:${SERIF};font-size:32px;line-height:1.15;margin:8px 0 0">${esc(f.name || f.company || "New enquiry")}</div>` +
    contact +
    slot +
    quote +
    (detailRows
      ? `<div style="margin:30px 0 10px;font-size:13px;color:${MUTED}">Details</div>` +
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${LINE};border-radius:10px;border-collapse:separate;border-spacing:0;overflow:hidden">${detailRows}</table>`
      : "") +
    (buttons ? `<div style="margin:30px 0 0">${buttons}</div>` : "") +
    `<div style="margin:${buttons ? "6px" : "30px"} 0 0;font-size:13px"><a href="${esc(link)}" style="color:${MUTED};text-decoration:none">Open in the Sheet &rarr;</a></div>` +
    `</div></div>` +
    `<div style="max-width:560px;margin:14px auto 0;text-align:center;font-size:12px;color:${MUTED}">Sent from the Kinesphere website. Set the Status in the Sheet once you have replied.</div>` +
    `</div>`;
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
