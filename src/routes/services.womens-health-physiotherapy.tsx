import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Activity,
  Brain,
  Compass,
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
import { breadcrumbLd, PHYSIO_CRUMB } from "@/lib/seo";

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

export const Route = createFileRoute("/services/womens-health-physiotherapy")({
  component: WomensHealthPage,
  head: () => ({
    meta: [
      { title: "Women's Health Physiotherapy in Bangalore | Kinesphere" },
      {
        name: "description",
        content:
          "Women's health physiotherapy in Bangalore, pelvic floor rehab, pregnancy and postpartum care, diastasis recti correction and menopause support at Kinesphere.",
      },
      { property: "og:title", content: "Women's Health Physiotherapy | Kinesphere Bangalore" },
      {
        property: "og:description",
        content:
          "You were not built to adjust. You were built to stay strong. Core, pelvic and postural care at every stage of womanhood.",
      },
      { property: "og:url", content: `${SITE_URL}/services/womens-health-physiotherapy` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services/womens-health-physiotherapy` }],
    scripts: [breadcrumbLd(PHYSIO_CRUMB, { name: "Women's Health Physiotherapy", path: "/services/womens-health-physiotherapy" })],
  }),
});

function WomensHealthPage() {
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
        intro={<>Recovery is measurable. Progress is visible. Strength at every stage is the goal.</>}
        items={OUTCOMES}
        icons={[<Compass />, <HandMetal />, <ShieldCheck />, <Activity />, <Sparkles />]}
      />
      <ExploreMoreServices currentSlug="womens" />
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
          <Sparkles className="w-8 h-8 md:w-10 md:h-10" /> Women&apos;s Health Physiotherapy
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
          You Were Not Built to Adjust.
          <br />
          <span className="relative inline-block">
            You Were Built to Stay Strong.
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
            Because every phase of womanhood deserves strength, not struggle. A
            woman&apos;s body changes, profoundly and powerfully. Through
            adolescence. Through pregnancy. Through motherhood. Through
            menopause.
          </p>
          <p>
            Yet too often, discomfort is dismissed as &ldquo;normal.&rdquo;
            Leakage after childbirth. Back pain during pregnancy. Core weakness.
            Pelvic heaviness.{" "}
            <span className="text-[color:var(--ink)]">
              It does not have to be that way.
            </span>
          </p>
          <p>
            At Kinesphere, Women&apos;s Health Physiotherapy is dedicated to
            restoring core strength, pelvic stability and correct posture, at
            every stage of life.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/contact-us"
            className="group inline-flex items-center gap-2 h-12 px-7 rounded-full bg-accent text-accent-foreground font-medium transition-transform hover:scale-[1.04]"
          >
            Book Your Assessment{" "}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </Link>
        </div>

        <ServiceHeroPhoto slug="womens" />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <StatCard n={4} suffix="" label="All Life Stages" reduced={reduced} />
          <StatCard n={10} suffix="" label="Years in the Fitness & Wellness Industry" reduced={reduced} />
          <StatCard n={100} suffix="%" label="Safe & Confidential" reduced={reduced} />
        </div>
      </div>
    </section>
  );
}

function StatCard({
  n,
  suffix,
  label,
  reduced,
}: {
  n: number;
  suffix: string;
  label: string;
  reduced: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const card = ref.current;
    const num = numRef.current;
    if (!card || !num) return;
    if (reduced) {
      num.textContent = `${n}${suffix}`;
      return;
    }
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
    const obj = { v: 0 };
    gsap.to(obj, {
      v: n,
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: { trigger: card, start: "top 85%" },
      onUpdate: () => (num.textContent = `${Math.round(obj.v)}${suffix}`),
    });
  }, [n, suffix, reduced]);

  return (
    <div
      ref={ref}
      className="rounded-3xl border border-border bg-card px-6 py-6 text-left"
    >
      <span
        ref={numRef}
        className="block text-accent"
        style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: "clamp(40px, 4.5vw, 56px)",
          lineHeight: 1,
        }}
      >
        0{suffix}
      </span>
      <div className="mt-2 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

/* ─────────── WHAT WE TREAT ─────────── */
const SYMPTOMS = [
  "Pelvic floor weakness",
  "Urinary incontinence",
  "Core weakness",
  "Pelvic heaviness",
  "Postural overload",
  "Hormonal stiffness",
];

const CONDITIONS = [
  "Postpartum recovery",
  "Diastasis recti",
  "Pregnancy-related back & pelvic pain",
  "Chronic pelvic pain",
  "Menopause-related stiffness",
  "Post-gynecological surgery",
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
          What we treat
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
          Strength at every stage. Support at every phase.
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
          Women experience unique musculoskeletal and pelvic health challenges
          throughout life, and each one deserves assessment, not dismissal.
        </p>

        <div className="mt-16 grid gap-10 lg:grid-cols-2 text-left">
          <SymptomPills label="Signs we look for" items={SYMPTOMS} />
          <ConditionsList label="Conditions we treat" items={CONDITIONS} />
        </div>
      </div>
    </section>
  );
}

/* ─────────── PROGRAMS ─────────── */
const PROGRAMS = [
  {
    icon: Sparkles,
    title: "Adolescent Girls",
    body: "Postural correction, sports-related pelvic issues, early strength foundation.",
  },
  {
    icon: HeartPulse,
    title: "Pregnant Women",
    body: "Safe prenatal exercise, back & pelvic pain management, childbirth preparation.",
  },
  {
    icon: Users,
    title: "Postpartum Mothers",
    body: "Core & pelvic floor rehab, diastasis recti correction, safe return to fitness.",
  },
  {
    icon: ShieldCheck,
    title: "Women in Midlife & Beyond",
    body: "Menopause-related stiffness, bone health support, balance & fall prevention.",
  },
  {
    icon: Stethoscope,
    title: "Post-Surgical Recovery",
    body: "Rehabilitation after gynecological and abdominal surgery.",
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
          Who we care for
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
          Care built around your stage of life.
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
    body: "Postural evaluation, core and pelvic floor assessment, movement and breathing analysis, and functional strength testing.",
  },
  {
    icon: Target,
    title: "Defining Your Goals",
    body: "Returning to exercise after childbirth, managing pelvic pain, building strength through menopause, or preparing for pregnancy. We co-create a goal that is realistic, safe and empowering.",
  },
  {
    icon: Zap,
    title: "Personalized Rehabilitation Plan",
    body: "Pelvic floor retraining, core stability rebuilding, mobility and strength progression, hormone-aware load management, and functional training for daily life.",
  },
  {
    icon: Brain,
    title: "Education & Empowerment",
    body: "We help you understand your body as part of healing it, awareness, breathing strategies, posture, and the lifestyle factors that shape recovery.",
  },
  {
    icon: LineChart,
    title: "Track Your Progress",
    body: "We regularly reassess strength, stability, control, symptom reduction and functional performance to ensure continuous improvement.",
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
          Our process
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
          We begin with understanding, not assumptions.
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-white/70 leading-relaxed">
          Every phase of womanhood is unique. Your goals guide the journey. We
          create programs that are structured yet adaptable to your body&apos;s
          response, sensitive, supportive, and science-based.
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
  "Pelvic Floor Control",
  "Safer Recovery",
  "Less Pain",
  "Confident Workouts",
  "Strength At Every Stage",
];


/* ─────────── EXTRA CARE ─────────── */
const EXTRAS = [
  {
    icon: ShieldCheck,
    title: "Prenatal & Postnatal Support",
    body: "Safe, guided movement through pregnancy and a structured return afterwards, breathing, core reconnection, pelvic floor retraining and gradual strength progression at your pace.",
  },
  {
    icon: Activity,
    title: "Pelvic Health & Post-Surgical Rehab",
    body: "Care for incontinence, chronic pelvic pain and recovery after gynecological or abdominal surgery, progressive, evidence-based and always delivered with privacy and dignity.",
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
          Beyond the basics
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
          Through pregnancy. After birth. And beyond.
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
  { icon: Stethoscope, label: "Clinical Excellence" },
  { icon: Dumbbell, label: "Pelvic Floor Rehab" },
  { icon: Star, label: "Expert Female Therapists" },
  { icon: Trophy, label: "10 Years in Fitness & Wellness" },
  { icon: ShieldCheck, label: "Safe & Confidential" },
  { icon: HeartPulse, label: "Pre & Postnatal Care" },
  { icon: Brain, label: "Menopause Support" },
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
          We do not ask you to adjust.{" "}
          <span className="text-accent">We help you stay strong.</span>
        </h2>
        <p className="mt-6 text-xl text-white/75">Experience the difference.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/contact-us"
            className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-accent text-accent-foreground font-medium hover:opacity-90 transition"
          >
            Book Appointment <ArrowRight className="w-4 h-4" />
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