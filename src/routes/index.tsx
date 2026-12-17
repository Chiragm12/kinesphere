import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles, X, Star, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import hero from "@/assets/photos/hero-sled.jpg";
import outdoorMobility from "@/assets/photos/moment-outdoor-1422.jpg";
import peopleHurdles from "@/assets/photos/people-hurdles.jpg";
import peopleBarbell from "@/assets/photos/people-barbell.jpg";
import peopleBand from "@/assets/photos/people-band.jpg";
import centrePsn from "@/assets/photos/centre-psn.jpg";
import centreAdram from "@/assets/photos/centre-adram.jpg";
import centreGurgaon from "@/assets/photos/centre-gurgaon.jpg";
import teamGroup from "@/assets/photos/team-group.jpg";
import drAbhijeet from "@/assets/photos/dr-abhijeet.jpg";
import drBharti from "@/assets/photos/dr-bharti.jpg";
import drDheeraj from "@/assets/photos/dr-dheeraj.jpg";
import drFayis from "@/assets/photos/dr-fayis.jpg";
import drNissi from "@/assets/photos/dr-nissi.jpg";
import drPriyanka from "@/assets/photos/dr-priyanka.jpg";
import care1 from "@/assets/photos/care-w01.jpg";
import care2 from "@/assets/photos/care-w15.jpg";
import care3 from "@/assets/photos/care-w25.jpg";
import care4 from "@/assets/photos/care-w10.jpg";
import care5 from "@/assets/photos/care-w13.jpg";
import care6 from "@/assets/photos/care-w09.jpg";
import { servicePhotos } from "@/lib/service-photos";
import { IntroSplash, useIntroDone } from "@/components/intro-splash";
import { useClosingSnap } from "@/components/closing-snap";
import forgoodImg from "@/assets/forgood.jpg";
import businessImg from "@/assets/business.jpg";
import { Reveal, Stagger } from "@/components/reveal";
import { Counter } from "@/components/counter";
import { BookButton } from "@/components/booking-modal";
import { physioServices, gymServices, heroTags, scenarios, centres, SITE_URL } from "@/lib/site-data";
import bodyFront from "@/assets/body-front.png";
import bodyBack from "@/assets/body-back.png";
// Pre-tinted blue line art on a transparent background. The tint is baked in
// because iOS Safari ignores CSS filters on SVG <image>, which left phones
// showing the raw white sprite.
import bodyMuscleMap from "@/assets/body-muscle-map-blue.png";
import { ReviewStories } from "@/components/review-stories";
import { Home as HomeIcon, Check, Building2, Briefcase } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Physiotherapy & Sports Rehab in Whitefield | Kinesphere" },
      { name: "description", content: "Kinesphere is a physiotherapy & performance studio with centres at PSN and Adram in Bangalore and on Golf Course Road, Gurgaon. Rehab, sports physio, and strength coaching, one thoughtful team." },
      { property: "og:title", content: "Kinesphere: Recovery meets Performance" },
      { property: "og:description", content: "Most clinics fix pain. Most gyms push hard. We do both, thoughtfully." },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    // Facts below are only what the site already publishes; no ratings or reviews.
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalBusiness",
          name: "Kinesphere",
          description: "Physiotherapy and performance training studio in Bengaluru.",
          url: `${SITE_URL}/`,
          telephone: "+91-9008449909",
          email: "info@kinesphere.in",
          medicalSpecialty: "Physiotherapy",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Tower 17 Basement, Prestige Shantiniketan, ITPL Main Road, Whitefield",
            addressLocality: "Bengaluru",
            postalCode: "560048",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "07:00",
            closes: "20:00",
          },
          sameAs: [
            "https://www.instagram.com/kinesphere_wellness",
            "https://www.linkedin.com/company/kinesphere-wellness/",
          ],
        }),
      },
    ],
  }),
});

function Home() {
  return (
    <>
      <IntroSplash />
      <Hero />
      <Gap />
      <BodyMapSection />
      <ServicesSection />
      <LocationsMarquee />
      <HomeCareSection />
      <Team />
      <Community />
      <DualCTA />
      <FinalCTA />
    </>
  );
}

/* ─────────────────────────  HERO  ─────────────────────────── */
function Hero() {
  // The entrance waits for the intro to hand over, so it is actually seen.
  const ready = useIntroDone();
  return (
    <section className="relative min-h-[100svh] flex items-end lg:items-center overflow-hidden bg-[color:var(--clinical-deep)] text-white">
      <motion.img
        src={hero}
        alt="Athlete driving a sled at full effort"
        className="absolute inset-0 w-full h-full object-cover object-[70%_center]"
        initial={{ scale: 1.15 }}
        animate={{ scale: ready ? 1 : 1.15 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Blue only where the copy sits (left, and the stats along the
          bottom) so the athlete reads in his own colours. */}
      <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--clinical-deep)]/85 via-[color:var(--clinical-deep)]/20 via-30% to-transparent to-55%" />
      <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--clinical-deep)]/80 via-[color:var(--clinical-deep)]/30 via-35% to-transparent to-60%" />
      {/* phones: text sits over the photo, so a light neutral scrim keeps it legible */}
      <div className="absolute inset-0 bg-black/30 lg:hidden" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-10 lg:pt-24 lg:pb-14 w-full">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" /> Bangalore · Physio + Performance
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-hero-serif text-[15vw] leading-[0.92] sm:text-8xl lg:text-[clamp(5rem,9vh+3.5vw,9rem)] lg:leading-[0.9] max-w-5xl"
        >
          Not just better.
          <br />
          <em className="hero-stronger pr-[0.08em]">Stronger.</em>
          <br />
          <span className="whitespace-nowrap">For life.</span>
        </motion.h1>

        <p className="mt-5 max-w-xl text-lg text-white/80">
          Where recovery meets performance. Coming back from injury, or chasing your next goal,
          we help you move, train, and feel better, every day.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <BookButton className="group inline-flex items-center gap-2 h-12 px-6 rounded-full bg-accent text-accent-foreground font-medium hover:brightness-110 transition">
            Book Appointment
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </BookButton>
          <a
            href="#community"
            className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-white/30 hover:border-white transition"
          >
            Join Our Community
          </a>
        </div>

        <RotatingTags />

        <div className="mt-10 grid grid-cols-3 max-w-2xl gap-6 border-t border-white/15 pt-8">
          <Stat value={1200} suffix="+" label="Successful recoveries" start={ready} />
          <Stat value={98} suffix="%" label="Client satisfaction" start={ready} />
          <Stat value={10} suffix="" label="Years in the fitness & wellness industry" start={ready} />
        </div>
      </div>
    </section>
  );
}

function Stat({
  value,
  suffix,
  label,
  start,
}: {
  value: number;
  suffix: string;
  label: string;
  start: boolean;
}) {
  return (
    <div>
      <div className="font-display text-3xl lg:text-5xl font-semibold">
        <Counter to={value} suffix={suffix} start={start} />
      </div>
      <div className="text-xs uppercase tracking-widest text-white/60 mt-2">{label}</div>
    </div>
  );
}

function RotatingTags() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % heroTags.length), 2400);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="mt-8 flex items-center gap-3 text-sm text-white/70 h-6">
      <span className="text-white/40">Sound familiar?</span>
      <div className="relative overflow-hidden h-6 flex-1 max-w-md">
        <AnimatePresence mode="wait">
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 text-white font-medium"
          >
            {heroTags[i]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─────────────────────────  GAP  ─────────────────────────── */
function Gap() {
  return (
    <section className="relative py-24 lg:py-40 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="italic text-accent" style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(22px, 2vw, 28px)", lineHeight: 1 }}>The gap we fill</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.02] max-w-5xl text-balance">
            Most clinics fix pain. Most gyms push hard.{" "}
            <span className="text-gradient-brand">We do both, thoughtfully.</span>
          </h2>
        </Reveal>

        <Stagger gap={0.12} className="mt-16 grid gap-6 md:grid-cols-3">
          {scenarios.map((s) => (
            <motion.div
              key={s.name}
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="p-8 rounded-3xl bg-card border border-border shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="text-6xl font-display font-semibold text-[color:var(--clinical)]/20">
                &ldquo;
              </div>
              <p className="text-lg leading-snug -mt-6">{s.line}</p>
              <p className="mt-6 text-sm text-muted-foreground">{s.name}</p>
            </motion.div>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <p className="mt-16 text-xl md:text-2xl max-w-3xl text-muted-foreground">
            That's why Kinesphere exists, to fill the gap between recovery and real-life strength.
          </p>
        </Reveal>
      </div>
      <ReviewStories />
    </section>
  );
}

/* ─────────────────────────  PROCESS  ─────────────────────────── */
type BodyPoint = {
  id: string;
  label: string;
  x: number; // percent of image width
  y: number; // percent of image height
  problem: string;
  fix: string;
  view: "front" | "back";
};

const bodyPoints: BodyPoint[] = [
  // Front
  { id: "neck", label: "Neck", x: 50, y: 15, view: "front", problem: "Stiffness, headaches, desk-posture pain.", fix: "Manual release, deep neck flexor retraining, ergonomic reset." },
  { id: "shoulder", label: "Shoulder", x: 64, y: 22, view: "front", problem: "Impingement, rotator cuff strain, overhead pain.", fix: "Scapular control, loaded mobility, progressive strength." },
  { id: "hip-flexor", label: "Hip flexor", x: 43, y: 52, view: "front", problem: "Tightness from sitting, pinching at the front of the hip.", fix: "Mobility + activation, single-leg strength, gait retraining." },
  { id: "knee", label: "Knee", x: 56, y: 74, view: "front", problem: "Runner's knee, ACL rehab, post-surgical recovery.", fix: "Quad/glute rebuild, return-to-sport protocol, plyometrics." },
  // Back
  { id: "upper-back", label: "Upper back", x: 58, y: 24, view: "back", problem: "Trap tension, scapular tightness, desk-neck load.", fix: "Thoracic mobility, scapular strength, breath mechanics." },
  { id: "lower-back", label: "Lower back", x: 50, y: 45, view: "back", problem: "Chronic ache, disc issues, sitting stiffness.", fix: "Core sequencing, hip-driven movement, graded loading." },
  { id: "glute", label: "Glute / Hip", x: 40, y: 55, view: "back", problem: "Weak glutes, SI joint pain, tight hip rotators.", fix: "Glute activation, single-leg strength, hip stability drills." },
  { id: "hamstring", label: "Hamstring", x: 55, y: 72, view: "back", problem: "Recurring strains, sciatic tension, tight posterior chain.", fix: "Eccentric loading, nerve glides, sprint mechanics." },
];

function BodyView({
  view,
  active,
  onSelect,
  className,
}: {
  view: "front" | "back";
  active: string;
  onSelect: (id: string) => void;
  className?: string;
}) {
  const src = view === "front" ? bodyFront : bodyBack;
  const points = bodyPoints.filter((p) => p.view === view);
  return (
    <div className={"relative mx-auto w-full max-w-[280px] " + (className ?? "") }>
      <div className="relative aspect-[2/3] rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden">
        <img
          src={src}
          alt={view === "front" ? "Front view of the body" : "Back view of the body"}
          className="absolute inset-0 w-full h-full object-contain p-4"
          draggable={false}
        />
        {points.map((p) => {
          const isActive = p.id === active;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect(p.id)}
              aria-label={p.label}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              {isActive && (
                <span className="absolute inset-0 -m-3 rounded-full bg-accent/30 animate-ping" />
              )}
              <span
                className={
                  "relative block w-4 h-4 rounded-full border-2 transition " +
                  (isActive
                    ? "bg-accent border-white shadow-[0_0_0_4px_var(--trial-shadow)]"
                    : "bg-white/70 border-white/90 group-hover:bg-accent group-hover:scale-110")
                }
              />
            </button>
          );
        })}
      </div>
      <p className="text-center text-[11px] uppercase tracking-[0.25em] text-white/50 mt-3">
        {view} view
      </p>
    </div>
  );
}

function ProcessSection() {
  const [view, setView] = useState<"front" | "back">("front");
  const [active, setActive] = useState<string>("knee");
  const point = bodyPoints.find((p) => p.id === active) ?? bodyPoints[0];

  const handleSelect = (id: string) => {
    setActive(id);
    const p = bodyPoints.find((bp) => bp.id === id);
    if (p) setView(p.view);
  };

  const switchView = (v: "front" | "back") => {
    setView(v);
    const first = bodyPoints.find((p) => p.view === v);
    if (first) setActive(first.id);
  };

  return (
    <section className="relative bg-[color:var(--ink)] text-white py-24 lg:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-accent font-medium">How we work</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold leading-tight max-w-3xl text-balance">
            Point to the pain. See how we fix it.
          </h2>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Bodies */}
          <div>
            {/* Desktop: both side by side */}
            <div className="hidden lg:grid grid-cols-2 gap-6">
              <BodyView view="front" active={active} onSelect={handleSelect} />
              <BodyView view="back" active={active} onSelect={handleSelect} />
            </div>

            {/* Mobile: toggle + one body */}
            <div className="lg:hidden">
              <div className="flex justify-center mb-4">
                <div className="inline-flex p-1 rounded-full border border-white/15 bg-white/5">
                  {(["front", "back"] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => switchView(v)}
                      className={
                        "px-4 h-8 rounded-full text-xs font-medium uppercase tracking-widest transition " +
                        (view === v ? "bg-accent text-white" : "text-white/60 hover:text-white")
                      }
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <BodyView view={view} active={active} onSelect={handleSelect} />
            </div>
          </div>

          {/* Info panel */}
          <div className="min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={point.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <div className="text-xs uppercase tracking-[0.25em] text-accent">{point.label}</div>
                <h3 className="mt-3 font-display text-3xl md:text-4xl font-semibold">
                  What we see
                </h3>
                <p className="mt-3 text-white/70 leading-relaxed">{point.problem}</p>
                <div className="mt-8 h-px bg-white/10" />
                <h3 className="mt-8 font-display text-3xl md:text-4xl font-semibold">
                  How we fix it
                </h3>
                <p className="mt-3 text-white/70 leading-relaxed">{point.fix}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  SERVICES  ─────────────────────────── */
/* ─────────────────────────  BODY MAP  ─────────────────────────── */
type BodyPart = {
  id: string;
  title: string;
  view: "front" | "back";
  symptoms: string;
  treatment: string;
  recovery: string;
  /* position + highlight zone, in pixels of body-muscle-map.png (447×391) */
  marker: { x: number; y: number; rx: number; ry: number };
};

const bodyParts: BodyPart[] = [
  { id: "neck", title: "Neck", view: "back", symptoms: "Tension headaches, radiating pain, stiffness", treatment: "Manual therapy, dry needling, postural retraining", recovery: "2–4 weeks", marker: { x: 320, y: 62, rx: 13, ry: 10 } },
  { id: "shoulder", title: "Shoulder", view: "front", symptoms: "Impingement, rotator cuff strain, limited overhead range", treatment: "Scapular control work, loaded mobility, progressive strength", recovery: "4–8 weeks", marker: { x: 82, y: 95, rx: 15, ry: 15 } },
  { id: "lower-back", title: "Lower Back", view: "back", symptoms: "Disc issues, sciatica, chronic ache", treatment: "Core stabilization, McKenzie method, load management", recovery: "6–12 weeks", marker: { x: 320, y: 150, rx: 26, ry: 14 } },
  { id: "hip", title: "Hip", view: "back", symptoms: "Impingement, glute weakness, groin pain", treatment: "Hip mobility, glute activation, single-leg strength", recovery: "4–10 weeks", marker: { x: 298, y: 178, rx: 16, ry: 14 } },
  { id: "knee", title: "Knee", view: "front", symptoms: "Runner's knee, ACL rehab, patellar tracking", treatment: "Quad & glute rebuild, gait retraining, plyometrics", recovery: "6–16 weeks", marker: { x: 103, y: 266, rx: 13, ry: 12 } },
  { id: "ankle", title: "Ankle", view: "front", symptoms: "Recurring sprains, stiffness, tendonitis", treatment: "Proprioception, calf loading, dynamic balance work", recovery: "3–8 weeks", marker: { x: 94, y: 344, rx: 11, ry: 9 } },
];

/* Crop windows into the sprite: each figure is shown at its true proportions. */
const BODY_CROP = {
  front: { x: 4, y: 6, w: 240, h: 368 },
  back: { x: 200, y: 6, w: 240, h: 368 },
} as const;
/* the sprite holds both figures; clip each view to its own half so the other
   figure's hand never peeks in at the edge */
const BODY_HALF = { front: { x: 0, w: 222.5 }, back: { x: 222.5, w: 224.5 } } as const;
const BODY_IMG = { w: 447, h: 391 };

function BodyFigure({ view, active, onSelect }: { view: "front" | "back"; active: BodyPart; onSelect: (id: string) => void }) {
  const c = BODY_CROP[view];
  const pct = (p: BodyPart) => ({
    left: `${((p.marker.x - c.x) / c.w) * 100}%`,
    top: `${((p.marker.y - c.y) / c.h) * 100}%`,
  });
  return (
    <div className="absolute inset-0">
      <svg viewBox={`${c.x} ${c.y} ${c.w} ${c.h}`} className="absolute inset-0 w-full h-full" aria-hidden>
        <defs>
          <radialGradient id={`zone-${view}`}>
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.85" />
            <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.25" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
          <clipPath id={`half-${view}`}>
            <rect x={BODY_HALF[view].x} y={0} width={BODY_HALF[view].w} height={BODY_IMG.h} />
          </clipPath>
          <pattern id={`bmgrid-${view}`} width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M12 0H0V12" fill="none" stroke="white" strokeWidth="0.35" />
          </pattern>
        </defs>
        <rect x={c.x} y={c.y} width={c.w} height={c.h} fill="var(--trial-panel)" />
        <rect x={c.x} y={c.y} width={c.w} height={c.h} fill={`url(#bmgrid-${view})`} opacity="0.07" />
        <image
          href={bodyMuscleMap}
          width={BODY_IMG.w}
          height={BODY_IMG.h}
          clipPath={`url(#half-${view})`}
        />
        {active.view === view && (
          <motion.ellipse
            key={active.id}
            cx={active.marker.x}
            cy={active.marker.y}
            fill={`url(#zone-${view})`}
            style={{ mixBlendMode: "screen" }}
            initial={{ rx: 0, ry: 0, opacity: 0 }}
            animate={{ rx: active.marker.rx * 1.6, ry: active.marker.ry * 1.6, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </svg>

      {bodyParts
        .filter((p) => p.view === view)
        .map((p) => {
          const isActive = p.id === active.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect(p.id)}
              aria-label={p.title}
              aria-pressed={isActive}
              className="absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 group focus:outline-none"
              style={pct(p)}
            >
              {isActive && <span className="absolute w-7 h-7 rounded-full bg-accent/35 animate-ping" />}
              <span
                className={
                  "relative block rounded-full border-2 transition-all duration-300 " +
                  (isActive
                    ? "w-4 h-4 bg-accent border-white shadow-[0_0_18px_var(--accent)]"
                    : "w-3 h-3 bg-white/70 border-white/80 group-hover:bg-accent group-hover:scale-125")
                }
              />
              <span
                className={
                  "pointer-events-none absolute left-1/2 top-full -translate-x-1/2 -mt-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider transition-opacity " +
                  (isActive ? "opacity-0" : "opacity-0 group-hover:opacity-100 bg-white/90 text-[color:var(--ink)]")
                }
              >
                {p.title}
              </span>
            </button>
          );
        })}
    </div>
  );
}

function BodyMapSection() {
  const [activeId, setActiveId] = useState<string>("lower-back");
  const active = bodyParts.find((p) => p.id === activeId) ?? bodyParts[0];
  const currentView = active.view;

  const labelStyle = "text-[11px] uppercase tracking-[0.2em] font-medium";

  return (
    <section className="py-24 lg:py-36 bg-[color:var(--ink)] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p
            className="italic text-accent"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: "clamp(22px, 2vw, 28px)",
              lineHeight: 1,
            }}
          >
            How we work
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold leading-tight max-w-3xl text-balance">
            Point to the pain. <span className="text-gradient-brand">See how we fix it.</span>
          </h2>
        </Reveal>

        {/* Body-part pills */}
        <div className="mt-10 flex flex-wrap gap-2">
          {bodyParts.map((p) => {
            const isActive = p.id === activeId;
            return (
              <motion.button
                key={p.id}
                type="button"
                onClick={() => setActiveId(p.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="relative rounded-full transition"
                style={{
                  padding: "8px 18px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  fontWeight: 500,
                  border: `1px solid ${isActive ? "var(--accent)" : "rgba(255,255,255,0.15)"}`,
                  backgroundColor: isActive ? "color-mix(in oklab, var(--accent) 15%, transparent)" : "rgba(255,255,255,0.04)",
                  color: isActive ? "var(--accent)" : "rgba(255,255,255,0.7)",
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="pill-glow"
                    className="absolute inset-0 rounded-full ring-1 ring-accent/60"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{p.title}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-12 grid lg:grid-cols-[40%_60%] gap-10 lg:gap-16 items-start">
          {/* Body illustration */}
          <div className="relative mx-auto w-full max-w-[300px] lg:max-w-[340px]">
            <div
              className="relative rounded-3xl border border-white/10 bg-[color:var(--trial-panel)] overflow-hidden"
              style={{ aspectRatio: `${BODY_CROP.front.w} / ${BODY_CROP.front.h}`, perspective: "1600px" }}
            >
              {/* subtle grid backdrop */}
              <svg className="absolute inset-0 w-full h-full opacity-[0.06]" aria-hidden>
                <defs>
                  <pattern id="bmGrid" width="18" height="18" patternUnits="userSpaceOnUse">
                    <path d="M18 0H0V18" fill="none" stroke="white" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#bmGrid)" />
              </svg>

              {/* 3D flip between front and back */}
              <motion.div
                className="absolute inset-0"
                style={{ transformStyle: "preserve-3d" }}
                animate={{ rotateY: currentView === "back" ? 180 : 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="absolute inset-0" style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
                  <BodyFigure view="front" active={active} onSelect={setActiveId} />
                </div>
                <div
                  className="absolute inset-0"
                  style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                >
                  <BodyFigure view="back" active={active} onSelect={setActiveId} />
                </div>
              </motion.div>
            </div>

            {/* front / back switch */}
            <div className="mt-4 flex justify-center">
              <div className="inline-flex p-1 rounded-full border border-white/15 bg-white/5">
                {(["front", "back"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setActiveId(bodyParts.find((p) => p.view === v)!.id)}
                    className={
                      "px-4 h-8 rounded-full text-[11px] font-medium uppercase tracking-[0.2em] transition " +
                      (currentView === v ? "bg-white text-[color:var(--ink)]" : "text-white/60 hover:text-white")
                    }
                  >
                    {v} view
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Info panel */}
          <div className="w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-8 lg:p-10 backdrop-blur-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className={labelStyle + " text-accent"}>Focus area</div>
                    <h3
                      className="mt-3"
                      style={{
                        fontFamily: "'Instrument Serif', serif",
                        fontWeight: 400,
                        fontSize: "clamp(40px, 5vw, 60px)",
                        lineHeight: 1,
                        color: "var(--trial-on-dark)",
                      }}
                    >
                      {active.title}
                    </h3>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className={labelStyle + " text-white/40"}>Recovery</div>
                    <div
                      className="mt-1 text-accent"
                      style={{ fontFamily: "'Instrument Serif', serif", fontSize: 22 }}
                    >
                      {active.recovery}
                    </div>
                  </div>
                </div>

                <div className="my-8 h-px bg-white/10" />

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className={labelStyle + " text-white/50 flex items-center gap-2"}>
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      Symptoms
                    </div>
                    <p
                      className="mt-3 text-white/85"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: 15.5, lineHeight: 1.6 }}
                    >
                      {active.symptoms}
                    </p>
                  </div>
                  <div>
                    <div className={labelStyle + " text-white/50 flex items-center gap-2"}>
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      Treatment
                    </div>
                    <p
                      className="mt-3 text-white/85"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: 15.5, lineHeight: 1.6 }}
                    >
                      {active.treatment}
                    </p>
                  </div>
                </div>

                <div className="mt-10 flex items-center gap-3">
                  <Link
                    to="/contact-us"
                    className="group shrink-0 whitespace-nowrap inline-flex items-center gap-2 h-11 px-5 rounded-full bg-accent text-accent-foreground text-sm font-medium hover:brightness-110 transition"
                  >
                    Book for this
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <span className="text-xs text-white/40">
                    Assessed + planned by our lead physio
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

const serviceDetails: Record<string, { how: string; href: string; steps: string[] }> = {
  neuro: { how: "Neuro-motor retraining, gait work, balance & task-specific drills, rebuilt in small, winnable steps.", href: "/services/neuro-physiotherapy", steps: ["Neuro screen", "Gait & balance", "Task-specific drills", "Home program"] },
  sports: { how: "Assessment → hands-on care → strength & return-to-sport testing. Same team, one plan.", href: "/services/sports-physiotherapy", steps: ["Movement assessment", "Manual therapy", "Loaded rehab", "Return-to-sport"] },
  pediatric: { how: "Play-based sessions that build coordination, strength and confidence at their pace.", href: "/services/pediatric-physiotherapy", steps: ["Play-based screen", "Coordination work", "Strength games", "Parent handoff"] },
  womens: { how: "Pelvic floor, pre/post-natal and hormonal-phase strength, private, unhurried, evidence-led.", href: "/services/womens-health-physiotherapy", steps: ["Private consult", "Pelvic floor work", "Phase-based strength", "Home program"] },
  geriatric: { how: "Fall prevention, joint care and gentle loading to keep you independent, longer.", href: "/services/geriatric-physiotherapy", steps: ["Fall-risk screen", "Joint care", "Gentle loading", "Independence plan"] },
  ortho: { how: "Root-cause assessment, manual therapy, and loaded rehab, not just symptom chasing.", href: "/services/orthopaedic-physiotherapy", steps: ["Movement screen", "Manual therapy", "Postural retraining", "Home program"] },
  "sport-specific": { how: "Position- and sport-specific conditioning blocks built around your calendar.", href: "/services/sports-specific-training", steps: ["Baseline testing", "Weakness profiling", "Sport-specific block", "Peak & re-test"] },
  strength: { how: "Progressive strength cycles with movement quality baked in, no ego, just outcomes.", href: "/services/strength-conditioning", steps: ["Movement audit", "Foundational build", "Progressive overload", "Re-test"] },
  lifestyle: { how: "Desk-body reset: posture, mobility, and daily strength that survives real life.", href: "/services/lifestyle-functional-training", steps: ["Posture screen", "Mobility reset", "Daily strength", "Habit lock-in"] },
};

function TabHint({ pointsTo }: { pointsTo: "physio" | "gym" }) {
  // The toggle is two equal tabs, so each tab's centre sits 25% in from its edge.
  // The hint is anchored there: the hand-drawn curve ends exactly on the target tab.
  const toRight = pointsTo === "gym";
  const label = toRight ? "psst, we also do gym" : "don't skip physio";
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6, transition: { duration: 0.2 } }}
      transition={{ duration: 0.45, delay: 0.15 }}
      className={
        "pointer-events-none absolute bottom-full mb-0.5 flex items-start " +
        (toRight ? "flex-row" : "flex-row-reverse")
      }
      style={toRight ? { right: "calc(25% - 6px)" } : { left: "calc(25% - 6px)" }}
      aria-hidden
    >
      <motion.span
        animate={{ y: [0, -3, 0] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
        className="whitespace-nowrap px-3 pt-0.5 pb-1 rounded-full leading-none shadow-sm"
        style={{
          fontFamily: "'Caveat', cursive",
          fontWeight: 700,
          fontSize: "clamp(19px, 1.7vw, 23px)",
          color: "var(--trial-hint)",
          background: "var(--trial-hint-bg)",
          border: "1.5px dashed var(--trial-hint-border)",
          rotate: toRight ? "-3deg" : "3deg",
        }}
      >
        {label}
      </motion.span>
      <svg
        viewBox="0 0 60 52"
        className="w-[52px] h-[46px] -ml-0.5 mt-2.5 shrink-0 overflow-visible"
        fill="none"
        style={{ transform: toRight ? undefined : "scaleX(-1)" }}
      >
        {/* loose loop then a clean drop onto the tab */}
        <motion.path
          d="M2 7 C 18 1, 34 2, 40 11 C 45 18, 38 24, 34 19 C 30 14, 42 10, 49 20 C 53 27, 54 38, 54 48"
          stroke="var(--trial-hint)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeInOut" }}
        />
        <motion.path
          d="M47.5 41.5 L54 49.5 L60 41"
          stroke="var(--trial-hint)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 1.05 }}
        />
      </svg>
    </motion.div>
  );
}

function ServicesSection() {
  const [track, setTrack] = useState<"physio" | "gym">("physio");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const items = track === "physio" ? physioServices : gymServices;

  return (
    <section id="services" className="py-14 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="italic text-accent" style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(22px, 2vw, 28px)", lineHeight: 1 }}>Our services</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold max-w-2xl text-balance">
                Tap a card. See how we fix it.
              </h2>
            </Reveal>
          </div>

          <div className="relative self-start md:self-end mt-14 md:mt-16 inline-block">
            {/* Playful hand-drawn annotation pointing to the Gym tab */}
            <AnimatePresence mode="wait" initial={false}>
              <TabHint key={track} pointsTo={track === "physio" ? "gym" : "physio"} />
            </AnimatePresence>

          <div className="inline-flex p-1 rounded-full border border-border bg-card">
            {(["physio", "gym"] as const).map((t) => {
              const active = track === t;
              return (
                <button
                  key={t}
                  onClick={() => {
                    setTrack(t);
                    setOpenSlug(null);
                  }}
                  style={
                    active
                      ? {
                          background:
                            "var(--trial-tab-bg)",
                          color: "var(--primary-foreground)",
                          boxShadow: "var(--trial-tab-shadow)",
                        }
                      : {
                          background: "var(--secondary)",
                          color: "var(--muted-foreground)",
                        }
                  }
                  className={
                    "px-5 h-10 rounded-full text-sm transition-all duration-200 ease-out " +
                    (active ? "font-bold" : "font-medium")
                  }
                >
                  <motion.span
                    animate={!active ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                    transition={{ repeat: !active ? Infinity : 0, duration: 1.6, ease: "easeInOut" }}
                    className="inline-block"
                  >
                    {t === "physio" ? "Physiotherapy" : "Gym & Performance"}
                  </motion.span>
                </button>
              );
            })}
          </div>
          </div>
        </div>

        <motion.div
          layout
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((s, i) => {
            const isOpen = openSlug === s.slug;
            const detail = serviceDetails[s.slug];
            return (
              <motion.article
                layout
                key={`${track}-${s.slug}`}
                onClick={() => setOpenSlug(isOpen ? null : s.slug)}
                whileHover={!isOpen ? { y: -6 } : undefined}
                transition={{ layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
                className={
                  "group relative overflow-hidden rounded-3xl border cursor-pointer p-6 flex flex-col bg-card border-border min-h-[185px] " +
                  (isOpen ? "sm:col-span-2 lg:col-span-2" : "")
                }
              >
                {servicePhotos[s.slug] && (
                  <motion.div
                    layout
                    className={
                      "relative -mx-6 -mt-6 mb-5 overflow-hidden bg-secondary " +
                      (isOpen ? "h-52 lg:h-64" : "h-40")
                    }
                  >
                    <img
                      src={servicePhotos[s.slug].src}
                      alt={servicePhotos[s.slug].alt}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: servicePhotos[s.slug].position ?? "center" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                  </motion.div>
                )}
                <motion.div layout="position" className="flex items-start justify-between">
                  <div className="text-xs font-mono text-muted-foreground">
                    0{i + 1} / {items.length}
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={s.href}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${s.title} page`}
                      className="group/arrow w-9 h-9 rounded-full grid place-items-center bg-secondary hover:bg-accent hover:text-accent-foreground transition"
                    >
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5" />
                    </Link>
                    {isOpen ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenSlug(null);
                        }}
                        aria-label={`Close ${s.title}`}
                        className="w-9 h-9 rounded-full grid place-items-center bg-secondary hover:bg-foreground hover:text-background transition"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    ) : null}
                  </div>
                </motion.div>

                <motion.div layout="position" className="mt-5">
                  <h3
                    className="text-balance"
                    style={{
                      fontFamily: "'Instrument Serif', serif",
                      fontWeight: 400,
                      fontSize: "clamp(24px, 2.6vw, 30px)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    className="mt-3 text-muted-foreground max-w-md"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "15px",
                      fontWeight: 400,
                      lineHeight: 1.5,
                    }}
                  >
                    {s.line}
                  </p>
                </motion.div>

                <AnimatePresence>
                  {isOpen && detail && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, delay: 0.1 }}
                      className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3"
                    >
                      {detail.steps.map((step, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-secondary/70 px-4 py-3"
                        >
                          <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                            Step {idx + 1}
                          </div>
                          <div
                            className="mt-1 text-foreground"
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              fontSize: "15px",
                              fontWeight: 500,
                            }}
                          >
                            {step}
                          </div>
                        </div>
                      ))}
                      <div className="col-span-2 md:col-span-4 mt-2 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm text-muted-foreground max-w-md">{detail.how}</p>
                        <Link
                          to={s.href}
                          onClick={(e) => e.stopPropagation()}
                          className="group/cta inline-flex items-center gap-2 h-10 px-5 rounded-full bg-foreground text-background text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          Open {s.title}
                          <ArrowRight className="w-4 h-4 transition-transform group-hover/cta:translate-x-1" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────  COMMUNITY  ─────────────────────────── */
function Community() {
  return (
    <section id="community" className="py-24 lg:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="italic text-accent" style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(22px, 2vw, 28px)", lineHeight: 1 }}>Community</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold text-balance max-w-3xl">
            We also have fun together.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-muted-foreground text-lg">
            Beyond the clinic and the gym, we're a community. Group runs, workshops, and events that
            bring people together.
          </p>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5" gap={0.06}>
          {[
            { src: outdoorMobility, alt: "A Kinesphere coach leading an outdoor group mobility session in the park" },
            { src: peopleHurdles, alt: "A client stepping over low hurdles while a physio watches" },
            { src: peopleBarbell, alt: "A client doing a barbell curl in the Kinesphere gym" },
            { src: peopleBand, alt: "A client working with a resistance band at shoulder height" },
          ].map(({ src, alt }, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6 }}
              className={
                "relative rounded-2xl overflow-hidden aspect-[3/4] " +
                (i % 2 === 1 ? "translate-y-6 lg:translate-y-10" : "")
              }
            >
              <img src={src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ─────────────────────────  HOME-BASED CARE  ─────────────────── */
/* ─────────────────────────  LOCATIONS  ─────────────────── */
/* Centre photos: replace these stand-ins with the real centre images once
   provided (import from @/assets and set here). null = "photo coming soon". */
const CENTRE_IMAGES: Record<string, string | null> = {
  psn: centrePsn, // gym floor photo; confirm it is the PSN centre
  adram: centreAdram, // Adaram centre paediatric room (client photo, Drive "Updated images")
  gurgaon: centreGurgaon, // Golf Course Road centre (client image)
};

function LocationsMarquee() {
  return (
    <section id="locations" aria-label="Our locations" className="relative py-16 md:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Reveal>
              <p className="italic text-accent" style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(22px, 2vw, 28px)", lineHeight: 1 }}>
                Our locations
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold text-balance">
                Find a centre near you.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="text-muted-foreground max-w-sm md:text-right">
              Two centres in Bangalore, one in Gurgaon.
            </p>
          </Reveal>
        </div>

        <Stagger gap={0.1} className="mt-10 grid gap-5 md:grid-cols-3">
          {centres.map((c) => (
            <CentreCard key={c.slug} centre={c} img={CENTRE_IMAGES[c.slug] ?? null} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function CentreCard({ centre: c, img }: { centre: (typeof centres)[number]; img: string | null }) {
  return (
    <motion.article
      variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-card border border-border shadow-sm hover:shadow-xl transition-shadow"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[color:var(--clinical-deep)]">
        {img ? (
          <img
            src={img}
            alt={`${c.name}, ${c.city}`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 grid place-items-center text-white"
            style={{
              background:
                "radial-gradient(circle at 25% 20%, color-mix(in oklab, var(--accent) 45%, transparent), transparent 55%), linear-gradient(135deg, var(--clinical-deep), var(--ink))",
            }}
          >
            <svg aria-hidden className="absolute inset-0 w-full h-full opacity-[0.12]">
              <defs>
                <pattern id={`grid-${c.slug}`} width="22" height="22" patternUnits="userSpaceOnUse">
                  <path d="M22 0H0V22" fill="none" stroke="white" strokeWidth="0.6" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#grid-${c.slug})`} />
            </svg>
            <div className="relative text-center">
              <MapPin className="mx-auto w-7 h-7 text-accent" />
              <div className="mt-2 font-display text-2xl font-semibold tracking-tight">Opening soon</div>
              <div className="text-xs uppercase tracking-[0.25em] text-white/60 mt-1">{c.city}</div>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <span
          className={
            "absolute top-4 left-4 text-[11px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full " +
            (c.soon ? "bg-accent text-accent-foreground" : "bg-white/95 text-[color:var(--ink)]")
          }
        >
          {c.focus}
        </span>
        <span className="absolute bottom-3 left-4 inline-flex items-center gap-1 text-xs uppercase tracking-[0.2em] text-white/90">
          <MapPin className="w-3.5 h-3.5" /> {c.city}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-semibold">{c.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{c.area}</p>
        <p className="mt-4 text-[15px] leading-relaxed">{c.blurb}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {c.services.map((sv) => (
            <li key={sv} className="text-xs rounded-full bg-secondary px-2.5 py-1 text-[color:var(--ink)]/75">
              {sv}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6 flex items-center gap-2">
          <>
            {c.bookWhatsapp ? (
              <a
                href={`https://wa.me/919008449909?text=${encodeURIComponent(c.bookWhatsapp)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-foreground text-background text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                Book here <ArrowRight className="w-4 h-4" />
              </a>
            ) : (
              <BookButton className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-foreground text-background text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors">
                Book here <ArrowRight className="w-4 h-4" />
              </BookButton>
            )}
            {c.maps ? (
              <a
                href={c.maps}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-border text-sm font-medium hover:border-foreground transition-colors"
              >
                Directions <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : null}
          </>
        </div>
      </div>
    </motion.article>
  );
}

/* Three ways to get care: clinic, home and workplace. The client asked that
   this band not read as "home care only", so each mode gets its own tab. */
type CareStat = { n?: number; text?: string; suffix?: string; label: string };
type CareMode = {
  key: string;
  tab: string;
  tabShort: string;
  where: string;
  Icon: typeof HomeIcon;
  headline: string;
  accentLine: string;
  copy: string;
  quote: string;
  quoteSub: string;
  stats: CareStat[];
  listTitle: string;
  checklist: string[];
  cta: { label: string; to: "/contact-us" | "/for-business" };
};

const CARE_MODES: CareMode[] = [
  {
    key: "clinic",
    tab: "Clinic-Based",
    tabShort: "Clinic",
    where: "At PSN & Adram, Bangalore",
    Icon: Building2,
    headline: "Your Recovery,",
    accentLine: "In Our Centres.",
    copy:
      "Assessment, hands-on therapy and supervised training in one place. Our physiotherapists and strength coaches work side by side at PSN and Adram, so you move from rehab to training without starting over.",
    quote: "\"Recovery and performance, under one roof.\"",
    quoteSub: "The same team tracks every session, from the first assessment to your return to sport or daily life.",
    stats: [
      { n: 2, label: "Centres in Bangalore" },
      { text: "Mon–Sat", label: "7 AM to 8 PM" },
      { text: "Physio + Gym", label: "One roof" },
    ],
    listTitle: "What's Included in Clinic-Based Care",
    checklist: [
      "Detailed assessment & personalised recovery plan",
      "Hands-on therapy and guided exercise, one-on-one",
      "Fully equipped rehab and strength floor",
      "Smooth hand-off from physiotherapy to strength training",
      "Progress reviewed at every visit",
    ],
    cta: { label: "Book a Clinic Visit", to: "/contact-us" },
  },
  {
    key: "home",
    tab: "Home Care",
    tabShort: "Home",
    where: "Physio at your doorstep",
    Icon: HomeIcon,
    headline: "Your Recovery,",
    accentLine: "At Your Doorstep.",
    copy:
      "No traffic, no waiting rooms, no schedule juggling. Our physiotherapists bring structured rehabilitation, pain management, and guided recovery directly to your home, one-on-one, in a space where you're already comfortable, so you stay consistent and heal faster.",
    quote: "\"Wherever you are, we're there.\"",
    quoteSub: "Expert physiotherapy that comes to you, nothing about your recovery should be harder than the recovery itself.",
    stats: [
      { n: 500, suffix: "+", label: "Home Sessions Delivered" },
      { n: 98, suffix: "%", label: "Would Book Again" },
      { n: 24, suffix: "–48hr", label: "Avg. Booking Time" },
    ],
    listTitle: "What's Included in Home-Based Care",
    checklist: [
      "Full at-home assessment & personalized recovery plan",
      "One-on-one sessions in your own space, no travel required",
      "Manual therapy, guided exercise, and progress tracking",
      "Flexible scheduling around your day, including evenings/weekends",
      "Same trusted physiotherapist for every visit (continuity of care)",
    ],
    cta: { label: "Book a Home Visit", to: "/contact-us" },
  },
  {
    key: "corporate",
    tab: "Employee Wellness",
    tabShort: "Corporate",
    where: "Programs at your workplace",
    Icon: Briefcase,
    headline: "Your Team's Health,",
    accentLine: "At Your Workplace.",
    copy:
      "We bring physiotherapy and performance training to corporates, helping teams stay pain-free, energised, and productive. Workshops, guided group sessions and on-site physio days, built around your calendar.",
    quote: "\"Healthy employees. Stronger businesses.\"",
    quoteSub: "On-site, at our centres, or facilitated, for teams of every size.",
    stats: [
      { n: 45, suffix: " min", label: "Guided sessions" },
      { n: 3, label: "Ways to deliver" },
      { text: "Any size", label: "Teams of all sizes" },
    ],
    listTitle: "What's Included in Employee Wellness",
    checklist: [
      "Posture, ergonomics and back-care workshops",
      "45-minute guided mobility and strength sessions",
      "Workstation reviews and quick movement screens",
      "On-site physio days with 1:1 consults",
      "Participation reporting for your People team",
    ],
    cta: { label: "Explore Employee Wellness", to: "/for-business" },
  },
];

function HomeCareSection() {
  const [modeKey, setModeKey] = useState(CARE_MODES[0].key);
  const mode = CARE_MODES.find((m) => m.key === modeKey) ?? CARE_MODES[0];
  const CREAM = "var(--accent)";
  const DEEP = "var(--trial-ink)"; // deep navy — matches site ink
  const swap = {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <section className="bg-background py-8 lg:py-10 px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto rounded-[40px] overflow-hidden text-white relative"
        style={{
          background:
            "var(--trial-care-bg)",
        }}
      >
        {/* Moving photo backdrop */}
        <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute inset-0 flex gap-4 home-photo-marquee"
            style={{ width: "200%" }}
          >
            {[
              care1, care2, care3, care4, care5, care6,
              care1, care2, care3, care4, care5, care6,
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                className="h-full w-[22%] object-cover rounded-2xl flex-shrink-0"
                loading="lazy"
              />
            ))}
          </div>
          {/* Tint + vignette to keep text legible */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "var(--trial-care-overlay)",
            }}
          />
        </div>

        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none opacity-[0.18]"
          style={{
            backgroundImage:
              "radial-gradient(color-mix(in oklab, var(--accent) 55%, transparent) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(ellipse at 80% 20%, black 0%, transparent 65%)",
          }}
        />
        {/* Dashed "route to your door" path */}
        <svg
          aria-hidden
          className="absolute -left-4 top-1/2 w-24 h-40 hidden lg:block opacity-40"
          viewBox="0 0 100 200"
          fill="none"
          stroke={CREAM}
          strokeWidth="2"
          strokeDasharray="6 8"
        >
          <path d="M10 10 Q 80 60 20 110 T 90 190" className="home-draw" />
        </svg>

        <div className="relative pt-8 lg:pt-10 px-6 md:px-12">
          <p className="text-[11px] md:text-xs uppercase tracking-[0.25em] text-white/60">
            Three ways to get care
          </p>
          <div
            role="tablist"
            aria-label="Ways to get care"
            className="mt-4 grid grid-cols-3 gap-2 md:gap-3 w-full"
          >
            {CARE_MODES.map((m) => {
              const active = m.key === mode.key;
              return (
                <button
                  key={m.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="care-panel"
                  onClick={() => setModeKey(m.key)}
                  className={
                    "group relative cursor-pointer flex flex-col md:flex-row items-center md:items-center justify-center md:justify-start gap-1.5 md:gap-3.5 rounded-2xl md:rounded-3xl border px-2 py-3 md:px-5 md:py-4 text-center md:text-left transition-all duration-300 " +
                    (active
                      ? "border-transparent"
                      : "border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.14] hover:border-white/40 hover:-translate-y-0.5 active:translate-y-0")
                  }
                  style={active ? { color: DEEP } : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="care-mode-pill"
                      className="absolute inset-0 rounded-2xl md:rounded-3xl"
                      style={{ background: CREAM, boxShadow: "0 10px 30px -12px color-mix(in oklab, var(--accent) 80%, transparent)" }}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span
                    className={
                      "relative grid place-items-center shrink-0 w-9 h-9 md:w-11 md:h-11 rounded-xl md:rounded-2xl transition-colors " +
                      (active ? "bg-[color:var(--trial-ink)]/10" : "bg-white/10 group-hover:bg-white/20")
                    }
                  >
                    <m.Icon className="w-4 h-4 md:w-5 md:h-5" />
                  </span>
                  <span className="relative min-w-0">
                    <span className="block font-semibold text-[12.5px] leading-tight md:text-base">
                      <span className="sm:hidden">{m.tabShort}</span>
                      <span className="hidden sm:inline">{m.tab}</span>
                    </span>
                    <span className={"hidden md:block mt-0.5 text-xs " + (active ? "opacity-70" : "text-white/60")}>
                      {m.where}
                    </span>
                  </span>
                  {!active && (
                    <ArrowRight className="hidden lg:block relative ml-auto w-4 h-4 text-white/40 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="care-panel"
          role="tabpanel"
          className="relative pt-6 pb-10 lg:pt-8 lg:pb-12 px-6 md:px-12 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
        >
          {/* LEFT COLUMN */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={mode.key} {...swap} className="relative">
              <h2
                className="font-extrabold leading-tight"
                style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
              >
                <span className="text-white">{mode.headline}</span>
                <br />
                <span
                  className="italic"
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    color: CREAM,
                    textShadow: "0 2px 20px var(--trial-shadow)",
                  }}
                >
                  {mode.accentLine}
                </span>
              </h2>

              <p className="mt-4 text-white/85 text-sm md:text-base leading-relaxed max-w-xl">
                {mode.copy}
              </p>

              <blockquote className="mt-5 border-l-4 pl-4 max-w-xl" style={{ borderColor: CREAM }}>
                <p className="text-white font-semibold text-lg md:text-xl">{mode.quote}</p>
                <p className="mt-2 text-sm text-white/70">{mode.quoteSub}</p>
              </blockquote>

              <div className="mt-6 grid grid-cols-3 gap-3 max-w-xl">
                {mode.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl p-3 border"
                    style={{
                      background: "var(--trial-accent-soft)",
                      borderColor: "var(--trial-accent-border)",
                    }}
                  >
                    <div
                      className={
                        "font-bold " +
                        (s.text
                          ? "text-[15px] sm:text-lg md:text-2xl leading-tight"
                          : "text-xl sm:text-2xl md:text-3xl whitespace-nowrap")
                      }
                      style={{ color: CREAM }}
                    >
                      {s.text ?? <Counter to={s.n ?? 0} suffix={s.suffix} duration={1.2} />}
                    </div>
                    <div className="mt-1 uppercase text-[10px] md:text-xs text-white/70 tracking-wider">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  to={mode.cta.to}
                  className="inline-flex items-center gap-2 rounded-full font-bold px-7 py-3.5 transition-transform hover:scale-[1.03] home-cta-glow"
                  style={{ background: CREAM, color: DEEP }}
                >
                  {mode.cta.label} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* RIGHT COLUMN — glass card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="relative"
          >
            <div
              className="rounded-3xl p-6 md:p-8 border shadow-2xl"
              style={{
                background: "var(--trial-accent-soft)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                borderColor: "var(--trial-accent-border)",
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={mode.key} {...swap}>
                  <div className="relative w-14 h-14">
                    <span className="absolute inset-0 rounded-2xl home-ring" style={{ border: `2px solid ${CREAM}` }} />
                    <span className="absolute inset-0 rounded-2xl home-ring home-ring-2" style={{ border: `2px solid ${CREAM}` }} />
                    <div
                      className="absolute inset-0 rounded-2xl flex items-center justify-center"
                      style={{ background: CREAM }}
                    >
                      <mode.Icon className="w-7 h-7" style={{ color: DEEP }} />
                    </div>
                  </div>
                  <h3 className="mt-5 text-white font-bold text-xl md:text-2xl">{mode.listTitle}</h3>
                  <ul className="mt-4 space-y-3">
                    {mode.checklist.map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.05 + i * 0.06 }}
                        className="flex items-start gap-3 text-white/95"
                      >
                        <span
                          className="mt-0.5 w-5 h-5 shrink-0 rounded-full flex items-center justify-center"
                          style={{ background: CREAM }}
                        >
                          <Check className="w-3.5 h-3.5" style={{ color: DEEP }} strokeWidth={3} />
                        </span>
                        <span className="text-sm md:text-base leading-snug">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <style>{`
        @keyframes home-kenburns { from { transform: scale(1); } to { transform: scale(1.05); } }
        .home-kenburns { animation: home-kenburns 20s ease-in-out infinite alternate; }
        @keyframes home-cta-breathe {
          0%, 100% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--accent) 45%, transparent), 0 8px 24px var(--trial-shadow); }
          50%      { box-shadow: 0 0 0 12px transparent, 0 12px 32px var(--trial-pulse-shadow); }
        }
        .home-cta-glow { animation: home-cta-breathe 3s ease-in-out infinite; }
        @keyframes home-float { 0%,100% { transform: translateY(0) rotate(0deg);} 50% { transform: translateY(-10px) rotate(2deg);} }
        .home-float { animation: home-float 6s ease-in-out infinite; }
        @keyframes home-ring-pulse {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        .home-ring { animation: home-ring-pulse 2.4s ease-out infinite; }
        .home-ring-2 { animation: home-ring-pulse 2.4s ease-out infinite; animation-delay: 1.2s; }
        @keyframes home-draw { from { stroke-dashoffset: 400;} to { stroke-dashoffset: 0;} }
        .home-draw { stroke-dasharray: 6 8; animation: home-draw 8s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .home-kenburns, .home-cta-glow, .home-float, .home-ring, .home-ring-2, .home-draw { animation: none !important; }
        }
      `}</style>
    </section>
  );
}

/* ─────────────────────────  TEAM  ─────────────────────────── */
/* Warm, light section — deliberately not blue, to break up the navy run
   (locations → home care) and feel human. */
const TEAM: { name: string; img: string; role?: string }[] = [
  { name: "Dr. Priyanka", img: drPriyanka, role: "Head of Physiotherapy" },
  { name: "Dr. Fayz", img: drFayis, role: "Lead Physiotherapist" },
  { name: "Dr. Abhijith", img: drAbhijeet },
  { name: "Dr. Bharti", img: drBharti },
  { name: "Dr. Dheeraj", img: drDheeraj },
  { name: "Dr. Nissi", img: drNissi },
];

function Team() {
  return (
    <section className="team-warm relative py-16 lg:py-24 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-24 w-[34rem] h-[34rem] rounded-full blur-3xl opacity-60"
        style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--accent) 22%, transparent), transparent 70%)" }}
      />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <Reveal>
          <div>
            <p className="italic" style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(20px, 1.8vw, 25px)", lineHeight: 1, color: "var(--trial-heading)" }}>
              Meet the people behind it
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold leading-tight text-balance text-[color:var(--ink)]">
              No commission. No sales pitch.{" "}
              <span style={{ color: "var(--trial-heading)" }}>Just humans who care.</span>
            </h2>
            <p className="mt-5 text-[color:var(--ink)]/70 max-w-lg text-sm lg:text-base leading-relaxed">
              Our team isn't here to upsell. They're here to guide. From the front desk to your physio,
              everyone at Kinesphere is trained to listen, explain, and support. We hire people you can
              trust, and we keep them around.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {["No packages pushed", "No subscriptions", "Plans you understand"].map((t) => (
                <li
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium text-[color:var(--ink)]/80"
                  style={{ borderColor: "var(--trial-accent-border)", background: "color-mix(in oklab, white 70%, transparent)" }}
                >
                  <Check className="w-3.5 h-3.5" style={{ color: "var(--trial-heading)" }} strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <figure className="relative">
            <div
              className="relative overflow-hidden rounded-3xl border shadow-xl aspect-[3/2]"
              style={{ borderColor: "color-mix(in oklab, var(--accent) 18%, var(--border))" }}
            >
              <img
                src={teamGroup}
                alt="The Kinesphere team together at the centre"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-[50%_40%]"
              />
            </div>
            <figcaption
              className="absolute -bottom-4 left-5 rounded-full bg-white px-4 py-2 text-xs font-medium text-[color:var(--ink)] shadow-md"
            >
              The Kinesphere team
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 mt-14 lg:mt-20">
        <Stagger gap={0.07} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
          {TEAM.map((m) => (
            <motion.figure
              key={m.name}
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-sm aspect-[4/5]"
            >
              <img
                src={m.img}
                alt={m.role ? `${m.name}, ${m.role}` : m.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 pt-10 bg-gradient-to-t from-[color:var(--ink)]/90 via-[color:var(--ink)]/40 to-transparent">
                <span className="block text-white" style={{ fontFamily: "'Instrument Serif', serif", fontSize: "22px", lineHeight: 1.1 }}>
                  {m.name}
                </span>
                {m.role && (
                  <span className="mt-1 block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B2F52D]">
                    {m.role}
                  </span>
                )}
              </figcaption>
            </motion.figure>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ─────────────────────────  DUAL CTA  ─────────────────────────── */
/* Each half mirrors the hero of the page it opens (same photo, overlay, eyebrow
   and headline), so clicking feels like the card expanding into the page. */
function DualCTA() {
  return (
    <section className="grid grid-cols-2">
      <CTAHalf
        to="/for-good"
        mobileEyebrow="For athletes"
        mobileTitle="Kinesphere for Good"
        eyebrow="Kinesphere for Good"
        title={<>Supporting Athletes. <span className="text-gradient-brand">Building Futures.</span></>}
        body="Training, rehab sponsorships, and mentorship for athletes who need it most."
        cta="Apply or sponsor"
        img={forgoodImg}
        tone="performance"
      />
      <CTAHalf
        to="/for-business"
        mobileEyebrow="For corporates"
        mobileTitle="Kinesphere for Business"
        eyebrow="Kinesphere for Business"
        title={<>Healthy employees. <span className="text-gradient-brand">Stronger businesses.</span></>}
        body="Physio and performance programs for teams, on-site, at our centres, or facilitated."
        cta="See programs"
        img={businessImg}
        tone="clinical"
      />
    </section>
  );
}

function CTAHalf({
  to,
  eyebrow,
  mobileEyebrow,
  mobileTitle,
  title,
  body,
  cta,
  img,
  tone,
}: {
  to: "/for-good" | "/for-business";
  eyebrow: string;
  mobileEyebrow: string;
  mobileTitle: string;
  title: React.ReactNode;
  body: string;
  cta: string;
  img: string;
  tone: "clinical" | "performance";
}) {
  const base = tone === "clinical" ? "var(--clinical-deep)" : "var(--ink)";
  return (
    <Link
      to={to}
      className="group relative overflow-hidden min-h-[300px] sm:min-h-[340px] md:min-h-[520px] flex items-end p-4 sm:p-6 md:p-10 lg:p-14 text-white"
      style={{ backgroundColor: base }}
    >
      <img
        src={img}
        alt=""
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        style={{ opacity: tone === "clinical" ? 0.55 : 0.45 }}
        loading="lazy"
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to top, ${base} 0%, color-mix(in oklab, ${base} 60%, transparent) 50%, transparent 100%)`,
        }}
      />

      {/* phone: compact half-width card */}
      <div className="relative md:hidden">
        <div className="text-[10px] uppercase tracking-[0.2em] text-white/75">{mobileEyebrow}</div>
        <h3 className="mt-2 font-display text-[17px] sm:text-xl font-semibold leading-tight">{mobileTitle}</h3>
        <p className="mt-2 text-[11.5px] sm:text-[13px] leading-snug text-white/80">{body}</p>
        <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
          Explore <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      {/* tablet + desktop */}
      <div className="relative max-w-xl hidden md:block">
        <div className="text-xs uppercase tracking-[0.25em] text-accent">{eyebrow}</div>
        <h3 className="mt-3 font-display text-4xl lg:text-5xl font-semibold leading-[1.02] text-balance">
          {title}
        </h3>
        <p className="mt-4 max-w-md text-base text-white/80">{body}</p>
        <div className="mt-6 inline-flex items-center gap-2 h-11 pl-5 pr-2 rounded-full border border-white/30 text-sm font-medium transition-colors group-hover:bg-white group-hover:text-[color:var(--ink)] group-hover:border-white">
          {cta}
          <span className="w-7 h-7 rounded-full bg-accent text-accent-foreground grid place-items-center">
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ─────────────────────────  FINAL CTA  ───────────────────────────
   The closing line and the site footer read as one last screen: same
   background, and the block is sized so the two together fill the viewport
   exactly. Scrolling down into it glides the page to land on that view. */
function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  useClosingSnap(ref);
  return (
    <section
      ref={ref}
      className="closing-cta relative isolate overflow-hidden flex items-center text-white pt-24 pb-10 lg:pt-20 lg:pb-12"
      style={{ minHeight: "calc(100svh - var(--footer-h, 0px))", backgroundColor: "var(--footer-bg)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[30rem] max-w-[140vw] rounded-full blur-3xl opacity-40"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--accent) 35%, transparent), transparent)" }}
      />
      <div className="w-full max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <Reveal>
          <h2
            className="font-display font-semibold leading-[1] text-balance"
            style={{ fontSize: "clamp(36px, min(7.5vw, 10svh), 104px)" }}
          >
            Let's rebuild together.{" "}
            <span className="text-gradient-brand">One step at a time.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-7 lg:mt-10 flex flex-wrap gap-3 justify-center">
            <BookButton className="inline-flex items-center gap-2 h-11 lg:h-12 px-5 lg:px-6 rounded-full bg-accent text-accent-foreground text-sm lg:text-base font-medium">
              Book Appointment <ArrowRight className="w-4 h-4" />
            </BookButton>
            <a
              href="#community"
              className="inline-flex items-center gap-2 h-11 lg:h-12 px-5 lg:px-6 rounded-full border border-white/30 text-sm lg:text-base hover:border-white transition"
            >
              Join our community
            </a>
          </div>
        </Reveal>
      </div>
      <div aria-hidden className="absolute bottom-0 inset-x-0 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="h-px bg-[color:var(--footer-line,rgba(255,255,255,0.12))]" />
      </div>
    </section>
  );
}
