/** Canonical public origin. Change when a custom domain goes live (also
    update public/robots.txt and public/sitemap.xml). */
// Temporary: switch back to "https://www.kinesphere.in" once that domain is live on Vercel.
export const SITE_URL = "https://kinesphere.vercel.app";

/** Google Apps Script web-app URL that receives every website form and files
    it into the enquiries Google Sheet (setup: integrations/google-sheets/README.md).
    Looks like https://script.google.com/macros/s/AKfy…/exec. While empty, forms
    show a "couldn't send" message instead of pretending to succeed. */
export const ENQUIRY_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbwqozDmX9YZlPDtds-GpwKBCE5Y8hOlOYvEBM2KpoHYp65cUFU127FTnJFJZGgOp6Oqbw/exec";

export const physioServices = [
  {
    slug: "sports",
    href: "/services/sports-physiotherapy",
    title: "Sports Physiotherapy",
    line: "Athletes don't just need to heal. They need to perform again.",
  },
  {
    slug: "ortho",
    href: "/services/orthopaedic-physiotherapy",
    title: "Orthopaedic Physiotherapy",
    line: "Pain is a message. We listen before we treat.",
  },
  {
    slug: "geriatric",
    href: "/services/geriatric-physiotherapy",
    title: "Geriatric Physiotherapy",
    line: "Live actively, move fearlessly, remain independent longer.",
  },
  {
    slug: "neuro",
    href: "/services/neuro-physiotherapy",
    title: "Neuro Physiotherapy",
    line: "When the nervous system falters, movement must be relearned, not forced.",
  },
  {
    slug: "womens",
    href: "/services/womens-health-physiotherapy",
    title: "Women's Health Physiotherapy",
    line: "Supporting strength through every stage of womanhood.",
  },
  {
    slug: "pediatric",
    href: "/services/pediatric-physiotherapy",
    title: "Pediatric Physiotherapy",
    line: "Helping children move, play, and grow without limits.",
  },
] as const;

export const gymServices = [
  {
    slug: "sport-specific",
    href: "/services/sports-specific-training",
    title: "Sports Specific Training",
    line: "Tailored conditioning across sports and competition levels.",
  },
  {
    slug: "strength",
    href: "/services/strength-conditioning",
    title: "Strength & Conditioning",
    line: "Strength is protection. Conditioning is freedom.",
  },
  {
    slug: "lifestyle",
    href: "/services/lifestyle-functional-training",
    title: "Lifestyle & Functional Training",
    line: "Fix desk-related pain. Correct alignment. Build posture that lasts.",
  },
] as const;

export const heroTags = [
  "Coming back from injury?",
  "Sitting too much & feeling stiff?",
  "Want to stay active as you age?",
  "Preparing for an event?",
  "Pediatric care (motor skills, growth)",
] as const;

export const process = [
  {
    step: "01",
    title: "Comprehensive Assessment & Planning",
    body: "Movement screens, history, and goals. We map exactly what your body needs before touching a treatment plan.",
  },
  {
    step: "02",
    title: "Advanced Physiotherapy Interventions",
    body: "Manual therapy, dry needling, neuromuscular re-education, evidence-based modalities, done thoughtfully, not reflexively.",
  },
  {
    step: "03",
    title: "Rehabilitation & Performance Enhancement",
    body: "Structured progressive loading in the gym, with the same team and the same plan, until you're stronger than before you got hurt.",
  },
] as const;

export const sportsConditions = [
  "Elite-level injury rehab & performance optimization",
  "Overuse injuries: runner's knee, shin splints, tendinitis",
  "School / academy-level youth sports programs",
  "Injury prevention & on-field support for teams",
  "Return-to-play after sprains, strains, tears, fractures",
] as const;

export const sportsOutcomes = [
  { title: "Restored Strength & Power", body: "Rebuild the tissue and the trust that has to hold it." },
  { title: "Confidence in Your Body", body: "Move without hesitation. Sprint without asking permission." },
  { title: "Performance Enhancement", body: "Not just back to baseline | better than before." },
] as const;

export const sportsFaq = [
  {
    q: "What is sports physiotherapy?",
    a: "A specialized branch focused on preventing, diagnosing, and treating injuries related to sports and exercise, from weekend runners to professional athletes.",
  },
  {
    q: "Do you support teams?",
    a: "Yes. Injury prevention programs, on-field care, and rehabilitation for sports academies and corporate teams.",
  },
  {
    q: "Can injuries be prevented?",
    a: "Movement screening, strength assessments, and corrective exercise programs identify and address injury risks before they become problems.",
  },
  {
    q: "How much does it cost?",
    a: "Consultation is ₹600; treatment sessions are ₹1000–1200 depending on modalities used. Sports-specific assessment packages also available.",
  },
  {
    q: "Recovery timelines?",
    a: "Minor sprains: 2–4 weeks. ACL reconstruction: 6–12 months. Exact timelines vary by individual and severity, confirmed after assessment.",
  },
] as const;

export const scenarios = [
  {
    name: "Jatin",
    line: "Got cleared after ACL surgery, but still didn't trust his knee.",
  },
  {
    name: "Lakshmi",
    line: "Was told to 'walk more.' Her legs still felt heavy.",
  },
  {
    name: "Sijeesh",
    line: "Trains daily. Wanted someone to look at the whole picture.",
  },
] as const;
/* Centres — single source for homepage cards, footer and booking.
   To swap in a real centre photo: drop the file in src/assets, import it in
   routes/index.tsx and set it on CENTRE_IMAGES. */
export const centres = [
  {
    slug: "psn",
    city: "Bangalore",
    name: "PSN Centre",
    area: "Prestige Shantiniketan, Whitefield",
    addr: "Tower 17 Basement, Prestige Shantiniketan, ITPL Main Road, Whitefield, Bengaluru 560048",
    focus: "Physio + Gym",
    blurb: "Our flagship, physiotherapy and a full performance floor under one roof.",
    services: ["Physiotherapy", "Strength & conditioning", "Sports rehab"],
    maps: "https://maps.app.goo.gl/C5eZq7dd2DbEiQ7E6",
    soon: false,
    bookWhatsapp: "",
  },
  {
    slug: "adram",
    city: "Bangalore",
    name: "Adram Centre",
    area: "EPIP Zone, Whitefield",
    addr: "Neil Rao Towers, Vijayanagar, EPIP Zone, Whitefield, Bengaluru 560066",
    focus: "Pediatric focus",
    blurb: "A calmer, play-first space built around kids, parents and family care.",
    services: ["Pediatric physio", "Motor skills", "Family care"],
    maps: "https://maps.app.goo.gl/sLGXmg8rb33Q8hDJ8",
    soon: false,
    bookWhatsapp: "",
  },
  {
    slug: "gurgaon",
    city: "Gurgaon",
    name: "Golf Course Road",
    area: "Golf Course Road, Gurgaon",
    addr: "Golf Course Road, Gurgaon",
    focus: "Physio + Gym",
    blurb: "Our first centre outside Bangalore. Same team, same system, with treatment rooms and a performance floor.",
    services: ["Physiotherapy", "Performance training"],
    maps: "https://maps.app.goo.gl/BYRhfvq5HwzqbYtN9",
    soon: false,
    // "Book here" opens the Kinesphere WhatsApp with this message ready to send.
    bookWhatsapp:
      "Hello Kinesphere, I would like to book an appointment at your Golf Course Road centre in Gurgaon. Kindly let me know the available dates and times. Thank you.",
  },
] as const;

export const SOCIAL = {
  instagram: "https://www.instagram.com/kinesphere_wellness",
  linkedin: "https://www.linkedin.com/company/kinesphere-wellness/",
} as const;
