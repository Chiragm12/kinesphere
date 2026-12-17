import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Activity,
  Brain,
  Compass,
  Footprints,
  HandMetal,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Waves,
  Zap,
  Users,
  Target,
  ClipboardList,
  LineChart,
  ArrowUpRight,
  Award,
  Stethoscope,
  Dumbbell,
  Star,
  Trophy,
} from "lucide-react";
import { ExploreMoreServices } from "@/components/explore-more-services";
import { SymptomPills, ConditionsList, OutcomesSection, ServiceHeroPhoto } from "@/components/service-sections";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_URL } from "@/lib/site-data";
import { breadcrumbLd, GYM_CRUMB } from "@/lib/seo";

/* ─────────── global setup ─────────── */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const WIGGLE_CONFIG = {
  rotation: 8,
  duration: 0.5,
  ease: "elastic.out(1.2, 0.4)",
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const l = () => setReduced(mq.matches);
    mq.addEventListener("change", l);
    return () => mq.removeEventListener("change", l);
  }, []);
  return reduced;
}

function useIsTouch() {
  const [touch, setTouch] = useState(false);
  useEffect(() => {
    setTouch(window.matchMedia("(hover: none)").matches);
  }, []);
  return touch;
}

export const Route = createFileRoute("/services/strength-conditioning")({
  component: StrengthConditioningPage,
  head: () => ({
    meta: [
      { title: "Strength & Conditioning in Bangalore | Kinesphere" },
      {
        name: "description",
        content:
          "Periodised strength and conditioning at Kinesphere Bangalore, engineered for athletes, post-surgical rehab and preventive longevity.",
      },
      { property: "og:title", content: "Strength & Conditioning | Kinesphere Bangalore" },
      {
        property: "og:description",
        content:
          "Engineered strength. Enduring performance. Bridging rehabilitation and performance.",
      },
      { property: "og:url", content: `${SITE_URL}/services/strength-conditioning` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services/strength-conditioning` }],
    scripts: [breadcrumbLd(GYM_CRUMB, { name: "Strength & Conditioning", path: "/services/strength-conditioning" })],
  }),
});

function StrengthConditioningPage() {
  useTabVisibilityTitle();
  const reduced = usePrefersReducedMotion();
  const touch = useIsTouch();
  const enableFancy = !reduced && !touch;

  return (
    <>
      <Hero reduced={reduced} />
      <Treats />
      <Process />
      <ExtraCare />
      <Programs enableFancy={enableFancy} />
      <OutcomesSection
        intro={<>Training results that show up in life and sport. Strength &amp; conditioning helps you achieve:</>}
        items={OUTCOMES}
        icons={[<ShieldCheck />, <HeartPulse />, <Activity />, <Sparkles />]}
      />
      <ExploreMoreServices currentSlug="strength" />
      <TrustMarquee />
      <ClosingCTA />
    </>
  );
}

/* ─────────── tab visibility title ─────────── */
function useTabVisibilityTitle() {
  useEffect(() => {
    const original = document.title;
    const onBlur = () => (document.title = "Hey, over here! 👋");
    const onFocus = () => (document.title = original);
    const onVis = () =>
      document.hidden ? onBlur() : onFocus();
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVis);
      document.title = original;
    };
  }, []);
}

/* ─────────── wiggle helper ─────────── */
function useWiggle<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onEnter = () => {
      gsap.fromTo(
        el,
        { rotate: -WIGGLE_CONFIG.rotation },
        {
          rotate: 0,
          duration: WIGGLE_CONFIG.duration,
          ease: WIGGLE_CONFIG.ease,
        }
      );
    };
    el.addEventListener("mouseenter", onEnter);
    return () => el.removeEventListener("mouseenter", onEnter);
  }, []);
  return ref;
}

/* ─────────── HERO ─────────── */
function Hero({ reduced }: { reduced: boolean }) {
  const labelRef = useWiggle<HTMLSpanElement>();
  const underlineRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    if (reduced || !underlineRef.current) return;
    const p = underlineRef.current;
    const len = p.getTotalLength();
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(p, {
      strokeDashoffset: 0,
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: { trigger: p, start: "top 85%" },
    });
  }, [reduced]);

  return (
    <section className="relative overflow-hidden bg-[color:var(--bone)] pt-40 pb-24 lg:pt-48 lg:pb-32 text-[color:var(--ink)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 text-center">
        <span
          ref={labelRef}
          className="inline-flex items-center gap-2 italic text-accent"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: "clamp(44px, 5vw, 72px)",
          }}
        >
          <Sparkles className="w-8 h-8 md:w-10 md:h-10" /> Strength &amp; Conditioning
        </span>

        <h1
          className="mt-6 text-balance"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontWeight: 400,
            fontSize: "clamp(48px, 8vw, 92px)",
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
          }}
        >
          Engineered Strength.
          <br />
          <span className="relative inline-block">
            Enduring Performance.
            <svg
              className="absolute left-0 -bottom-3 w-full"
              height="14"
              viewBox="0 0 400 14"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                ref={underlineRef}
                d="M2 8 C 100 2, 300 14, 398 6"
                stroke="var(--accent)"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <div className="mt-10 max-w-2xl mx-auto space-y-4 text-lg text-muted-foreground leading-relaxed">
          <p>
            At Kinesphere, Strength &amp; Conditioning is not just about lifting
            heavier or moving faster. It is about engineering the human body to
            perform without limitation.
          </p>
          <p>
            Whether you are returning from injury, striving for peak athletic
            output, or investing in preventive longevity, our system bridges the
            gap between rehabilitation and performance.
          </p>
          <p>
            <span className="text-[color:var(--ink)]">
              We do not guess. We assess. We do not randomly prescribe exercises.
              We construct systems.
            </span>
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/contact-us"
            className="group inline-flex items-center gap-2 h-12 px-7 rounded-full bg-accent text-accent-foreground font-medium transition-transform hover:scale-[1.04]"
          >
            Enroll for Your Program{" "}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </Link>
        </div>

        <ServiceHeroPhoto slug="strength" />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <StatCard label="All Levels" reduced={reduced} />
          <StatCard label="Science-Based" reduced={reduced} />
          <StatCard label="Periodised Training" reduced={reduced} />
        </div>
      </div>
    </section>
  );
}

function StatCard({ label, reduced }: { label: string; reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const card = ref.current;
    if (!card || reduced) return;
    gsap.fromTo(
      card,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 85%" },
      }
    );
  }, [reduced]);

  return (
    <div
      ref={ref}
      className="rounded-3xl border border-border bg-card px-6 py-7 text-center"
    >
      <span
        className="block text-accent"
        style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: "clamp(26px, 2.6vw, 34px)",
          lineHeight: 1.1,
        }}
      >
        {label}
      </span>
    </div>
  );
}

/* ─────────── WHAT WE TREAT ─────────── */
const SYMPTOMS = [
  "Explosive power",
  "Injury prevention",
  "Post-surgical rehab",
  "Mobility and stability",
  "Metabolic health",
  "Periodised training",
  "Progressive overload",
  "Joint stability",
  "Recovery adaptation",
  "Work capacity",
];

const CONDITIONS = [
  "Athletes and Fitness Enthusiasts",
  "Pre and Post-Surgical Rehabilitation",
  "Preventive Care Seekers",
];

function Treats() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
        <p
          className="italic text-accent"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: "clamp(26px, 2.4vw, 34px)",
          }}
        >
          Who benefits
        </p>
        <h2
          className="mt-4 max-w-5xl mx-auto text-balance"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontWeight: 400,
            fontSize: "clamp(48px, 7vw, 88px)",
            lineHeight: 1.05,
          }}
        >
          Built for every body that refuses to slow down.
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
          Whether you are an athlete chasing performance, recovering from
          surgery, or investing in long-term health, our programs are built for
          you.
        </p>

        <div className="mt-16 grid gap-10 lg:grid-cols-2 text-left">
          <SymptomPills label="Gaps we close" items={SYMPTOMS} />
          <ConditionsList label="Sports we cover" items={CONDITIONS} />
        </div>
      </div>
    </section>
  );
}

/* ─────────── PROGRAMS ─────────── */
const PROGRAMS = [
  {
    icon: Trophy,
    title: "Athletes and Fitness Enthusiasts",
    body: "Build explosive power, improve agility and endurance, reduce injury risk, break plateaus.",
  },
  {
    icon: HeartPulse,
    title: "Pre and Post-Surgical Rehabilitation",
    body: "Restore muscular balance, rebuild lost strength, improve joint stability, return safely to activity.",
  },
  {
    icon: ShieldCheck,
    title: "Preventive Care Seekers",
    body: "Correct posture and movement faults, improve mobility and metabolic health, age stronger, not slower.",
  },
];


function Programs({ enableFancy }: { enableFancy: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!enableFancy) return;
    const w = wrapRef.current;
    if (!w) return;
    const cards = Array.from(w.querySelectorAll<HTMLElement>("[data-card]"));

    const handlers = cards.map((card, i) => {
      const enter = () => {
        cards.forEach((c, j) => {
          if (j === i) {
            gsap.to(c, {
              scale: 1.04,
              y: -8,
              duration: 0.6,
              ease: "elastic.out(1, 0.4)",
            });
          } else {
            const dir = j < i ? -1 : 1;
            gsap.to(c, {
              x: dir * 18,
              scale: 0.98,
              duration: 0.6,
              ease: "elastic.out(1, 0.4)",
            });
          }
        });
      };
      const leave = () => {
        gsap.to(cards, {
          scale: 1,
          x: 0,
          y: 0,
          duration: 0.7,
          ease: "elastic.out(1, 0.5)",
        });
      };
      card.addEventListener("mouseenter", enter);
      card.addEventListener("mouseleave", leave);
      return { card, enter, leave };
    });
    return () => {
      handlers.forEach(({ card, enter, leave }) => {
        card.removeEventListener("mouseenter", enter);
        card.removeEventListener("mouseleave", leave);
      });
    };
  }, [enableFancy]);

  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
        <p
          className="italic text-accent"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: "clamp(26px, 2.4vw, 34px)",
          }}
        >
          Who we train
        </p>
        <h2
          className="mt-4 max-w-5xl mx-auto text-balance"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontWeight: 400,
            fontSize: "clamp(48px, 7vw, 88px)",
            lineHeight: 1.05,
          }}
        >
          Three paths. One engineering system.
        </h2>

        <div
          ref={wrapRef}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 text-left"
        >
          {PROGRAMS.map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              data-card
              className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 min-h-[260px] flex flex-col justify-between shadow-sm will-change-transform"
            >
              <div className="relative flex items-start justify-between">
                <ProgramIcon Icon={Icon} />
                <span className="text-xs font-mono text-muted-foreground">
                  0{i + 1}
                </span>
              </div>
              <div className="relative mt-8">
                <h3
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontSize: "clamp(26px, 2.6vw, 32px)",
                    lineHeight: 1.1,
                    fontWeight: 400,
                  }}
                >
                  {title}
                </h3>
                <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
                  {body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramIcon({ Icon }: { Icon: React.ComponentType<{ className?: string }> }) {
  const ref = useWiggle<HTMLSpanElement>();
  return (
    <span
      ref={ref}
      className="w-12 h-12 rounded-2xl bg-accent/15 text-accent grid place-items-center"
    >
      <Icon className="w-6 h-6" />
    </span>
  );
}

/* ─────────── PROCESS ─────────── */
const STEPS = [
  {
    icon: ClipboardList,
    title: "Comprehensive Assessment",
    body: "Movement efficiency, joint integrity, stability and mobility balance, strength ratios and energy system capacity, plus asymmetry, load tolerance and neuromuscular control.",
  },
  {
    icon: Compass,
    title: "Structural Foundation Phase",
    body: "Before intensity, we restore mobility where restricted, stability where deficient, core integration and posterior chain activation. Without foundation, intensity becomes injury.",
  },
  {
    icon: Dumbbell,
    title: "Progressive Strength Development",
    body: "Compound, multi-planar movement: squats and hinges, push and pull patterns, rotational control, loaded carries, explosive integration. Strength must transfer to life and sport.",
  },
  {
    icon: Activity,
    title: "Conditioning Integration",
    body: "Energy systems trained strategically, aerobic base, anaerobic power, speed endurance, recovery adaptation. Conditioning is structured stress, not exhaustion.",
  },
  {
    icon: LineChart,
    title: "Periodised Progression",
    body: "Every phase has intent: build, load, intensify, peak, recover. Progress is measurable. Adaptation is deliberate.",
  },
];


function Process() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const w = wrapRef.current;
    if (!w) return;
    const ctx = gsap.context(() => {
      // Scroll-drawn central spine (scaleY keeps the draw locked to the
      // rendered pixel height on every breakpoint)
      const path = pathRef.current;
      if (path) {
        gsap.set(path, { scaleY: 0, transformOrigin: "top center" });
        gsap.to(path, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: w,
            start: "top 65%",
            end: "bottom 85%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }

      // Glowing comet that rides the spine as it draws
      const comet = w.querySelector<HTMLElement>("[data-comet]");
      if (comet) {
        gsap.fromTo(
          comet,
          { top: "0%", opacity: 0 },
          {
            top: "100%",
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: w,
              start: "top 65%",
              end: "bottom 85%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // Each step reveals once, alternating from its own side
      const items = gsap.utils.toArray<HTMLElement>("[data-step]", w);
      items.forEach((el, i) => {
        // Phones are single-column: rise straight up so nothing slides past
        // the screen edge (that widened the page and made swipes catch).
        const wide = window.matchMedia("(min-width: 768px)").matches;
        const fromX = wide ? (i % 2 === 0 ? -70 : 70) : 0;
        gsap.fromTo(
          el,
          { xPercent: 0, x: fromX, y: 40, opacity: 0, rotateZ: wide ? (i % 2 === 0 ? -2 : 2) : 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            rotateZ: 0,
            duration: 1.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Spine nodes pop as they reach the middle of the screen
      gsap.utils.toArray<HTMLElement>("[data-node]", w).forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: "back.out(2.4)",
            scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
          }
        );
      });

      // Big numeral parallax + pop
      gsap.utils.toArray<HTMLElement>("[data-bignum]", w).forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.5, opacity: 0, rotate: -8 },
          {
            scale: 1,
            opacity: 1,
            rotate: 0,
            duration: 1,
            ease: "elastic.out(1, 0.6)",
            scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
          }
        );
        gsap.to(el, {
          yPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });

      ScrollTrigger.refresh();
    }, w);
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 lg:py-32 bg-[color:var(--ink)] text-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
        <p
          className="italic text-accent"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: "clamp(26px, 2.4vw, 34px)",
          }}
        >
          The performance blueprint
        </p>
        <h2
          className="mt-4 max-w-5xl mx-auto text-balance"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontWeight: 400,
            fontSize: "clamp(48px, 7vw, 88px)",
            lineHeight: 1.05,
          }}
        >
          We do not guess. We assess.
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-white/70 leading-relaxed">
          We do not randomly prescribe exercises. We construct systems, each
          phase built on the evidence of the phase before it, from assessment to
          foundation to peak.
        </p>

        <div ref={wrapRef} className="relative mt-24 mx-auto max-w-5xl text-left">
          {/* central spine (desktop centered / mobile left) */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 h-full left-4 md:left-1/2 md:-translate-x-1/2 w-[6px]"
          >
            <div className="absolute inset-0 rounded-full bg-white/[0.08]" />
            <div
              ref={pathRef}
              className="absolute inset-x-0 top-0 h-full origin-top rounded-full bg-accent"
            />
            <span
              data-comet
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-accent opacity-0"
              style={{ boxShadow: "0 0 24px 8px rgba(178,245,45,0.55)" }}
            />
          </div>

          <div className="flex flex-col gap-16 md:gap-24 pl-12 md:pl-0">
            {STEPS.map(({ icon: Icon, title, body }, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={title}
                  className="relative md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8"
                >
                  {/* mobile spine node */}
                  <span
                    aria-hidden
                    data-node
                    className="md:hidden absolute -left-[42px] top-8 w-6 h-6 rounded-full bg-accent shadow-[0_0_0_6px_rgba(178,245,45,0.15)]"
                  />
                  {/* card */}
                  <div
                    data-step
                    className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] md:backdrop-blur p-8 ${
                      left ? "md:col-start-1" : "md:col-start-3"
                    }`}
                  >
                    <div className="relative flex items-center justify-between">
                      <ProgramIcon Icon={Icon} />
                      <StepNumber n={i + 1} />
                    </div>
                    <h3
                      className="relative mt-6"
                      style={{
                        fontFamily: "'Instrument Serif', serif",
                        fontSize: "clamp(28px, 3vw, 40px)",
                        lineHeight: 1.1,
                        fontWeight: 400,
                      }}
                    >
                      {title}
                    </h3>
                    <p className="relative mt-3 text-[16px] text-white/70 leading-relaxed">
                      {body}
                    </p>
                  </div>

                  {/* spine node */}
                  <div className="hidden md:flex md:col-start-2 items-center justify-center">
                    <span data-node className="relative grid place-items-center w-6 h-6 rounded-full bg-accent shadow-[0_0_0_6px_rgba(178,245,45,0.15)]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepNumber({ n }: { n: number }) {
  const ref = useWiggle<HTMLSpanElement>();
  return (
    <span
      ref={ref}
      className="inline-block text-2xl font-semibold text-accent"
      style={{ fontFamily: "'Instrument Serif', serif" }}
    >
      0{n}
    </span>
  );
}

/* ─────────── OUTCOMES (horizontal pinned) ─────────── */
const OUTCOMES = [
  "Stronger & More Stable",
  "Reduced Injury Recurrence",
  "Higher Endurance Capacity",
  "Transformation That Lasts",
];


/* ─────────── EXTRA CARE ─────────── */
const EXTRAS = [
  {
    icon: Target,
    title: "From Fragile To Formidable",
    body: "Stronger joints, more efficient movement, better posture and body composition, capacity you feel in daily life, not just on a lifting chart.",
  },
  {
    icon: Award,
    title: "Not Just Stronger Muscles",
    body: "A stronger system: faster response, higher work capacity, lower risk of reinjury, and the confidence that your body will hold up when you ask more of it.",
  },
];

function ExtraCare() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const w = wrapRef.current;
    if (!w) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-extra]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0, rotate: i % 2 === 0 ? -1.5 : 1.5 },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      });
    }, w);
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div ref={wrapRef} className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
        <p
          className="italic text-accent"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: "clamp(26px, 2.4vw, 34px)",
          }}
        >
          Why it holds
        </p>
        <h2
          className="mt-4 max-w-5xl mx-auto text-balance"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontWeight: 400,
            fontSize: "clamp(48px, 7vw, 88px)",
            lineHeight: 1.05,
          }}
        >
          Strength that outlives the programme.
        </h2>

        <div className="mt-14 grid gap-5 lg:grid-cols-2 text-left">
          {EXTRAS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              data-extra
              className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 lg:p-10 shadow-sm"
            >
              <ProgramIcon Icon={Icon} />
              <h3
                className="mt-6"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: "clamp(28px, 3vw, 40px)",
                  lineHeight: 1.1,
                  fontWeight: 400,
                }}
              >
                {title}
              </h3>
              <p className="mt-4 text-[16px] text-muted-foreground leading-relaxed">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── TRUST MARQUEE ─────────── */
const TRUST_ITEMS = [
  { icon: Award, label: "Evidence-Based Care" },
  { icon: Stethoscope, label: "Physio-Informed" },
  { icon: Dumbbell, label: "Rehab To Performance" },
  { icon: Star, label: "Periodised Training" },
  { icon: Trophy, label: "Progressive Overload" },
  { icon: ShieldCheck, label: "Certified Team" },
  { icon: HeartPulse, label: "Strength Testing" },
  { icon: Brain, label: "Science-Based" },
];

const ACCENTS = [
  "var(--accent)",
  "var(--clinical)",
  "var(--performance-warm)",
  "var(--ink)",
];

function shuffleNoAdjacent<T extends { label: string; color: string }>(items: T[]) {
  const arr = [...items];
  // Seeded, not Math.random: server and browser must render the same order
  // or React throws a hydration error.
  let seed = 0;
  for (const ch of items.map((x) => x.color + x.label).join("")) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rand = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  for (let i = 1; i < arr.length; i++) {
    if (arr[i].color === arr[i - 1].color || arr[i].label === arr[i - 1].label) {
      const swap = arr.findIndex(
        (x, k) =>
          k > i &&
          x.color !== arr[i - 1].color &&
          x.label !== arr[i - 1].label &&
          (k + 1 >= arr.length ||
            (arr[k + 1].color !== arr[i].color &&
              arr[k + 1].label !== arr[i].label))
      );
      if (swap > 0) [arr[i], arr[swap]] = [arr[swap], arr[i]];
    }
  }
  return arr;
}

function TrustMarquee() {
  const rows = [0, 1].map((r) => {
    const seeded = TRUST_ITEMS.map((it, i) => ({
      ...it,
      color: ACCENTS[(i + r) % ACCENTS.length],
    }));
    return shuffleNoAdjacent(seeded);
  });

  return (
    <section className="py-16 lg:py-20 bg-background border-y border-border overflow-hidden">
      <div className="space-y-6">
        <MarqueeRow items={rows[0]} direction={-1} />
        <MarqueeRow items={rows[1]} direction={1} />
      </div>
    </section>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: { icon: React.ComponentType<{ className?: string }>; label: string; color: string }[];
  direction: 1 | -1;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    const tween = gsap.to(el, {
      x: direction === -1 ? -half : 0,
      duration: 40,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: (x: string) => {
          const n = parseFloat(x);
          if (direction === -1) return `${((n % -half) + -half) % -half}px`;
          return `${((n % half) + half) % half}px`;
        },
      },
    });
    if (direction === 1) gsap.set(el, { x: -half });
    return () => {
      tween.kill();
    };
  }, [direction]);

  const doubled = [...items, ...items];

  return (
    <div className="relative">
      <div ref={trackRef} className="flex gap-4 w-max will-change-transform">
        {doubled.map((it, i) => {
          const Icon = it.icon;
          return (
            <div
              key={i}
              className="flex items-center gap-3 rounded-full border border-border bg-card px-6 py-3 shrink-0"
              style={{ color: it.color }}
            >
              <Icon className="w-5 h-5" />
              <span
                className="text-sm font-medium tracking-wide uppercase"
                style={{ color: "var(--foreground)" }}
              >
                {it.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────── CLOSING CTA ─────────── */
function ClosingCTA() {
  return (
    <section className="relative py-24 lg:py-32 text-white overflow-hidden" style={{ backgroundColor: "var(--footer-bg)" }}>
      <div
        className="absolute inset-0 opacity-25"
        style={{
          background:
            "radial-gradient(ellipse at top, var(--trial-sky) 0%, transparent 60%)",
        }}
        aria-hidden
      />
      <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <h2
          className="text-balance"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: "clamp(40px, 6vw, 76px)",
            lineHeight: 1.05,
            fontWeight: 400,
          }}
        >
          We do not just build muscle.{" "}
          <span className="text-accent">We engineer capable bodies.</span>
        </h2>
        <p className="mt-6 text-xl text-white/75">From fragile to formidable.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/contact-us"
            className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-accent text-accent-foreground font-medium hover:opacity-90 transition"
          >
            Enroll for Your Program <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/for-good"
            className="inline-flex items-center gap-2 h-12 px-7 rounded-full border border-white/25 text-white font-medium hover:bg-white/10 transition"
          >
            Join Our Community
          </Link>
        </div>
      </div>
    </section>
  );
}