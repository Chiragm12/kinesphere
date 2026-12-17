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

export const Route = createFileRoute("/services/orthopaedic-physiotherapy")({
  component: OrthopaedicPage,
  head: () => ({
    meta: [
      { title: "Orthopaedic Physiotherapy in Bangalore | Kinesphere" },
      {
        name: "description",
        content:
          "Orthopaedic physiotherapy in Bangalore, manual therapy, dry needling and targeted exercise for back pain, joint injuries and post-surgical recovery.",
      },
      { property: "og:title", content: "Orthopaedic Physiotherapy | Kinesphere Bangalore" },
      {
        property: "og:description",
        content:
          "Pain is a message. We listen before we treat. Root-cause orthopaedic rehab that restores mobility, strength and confidence.",
      },
      { property: "og:url", content: `${SITE_URL}/services/orthopaedic-physiotherapy` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services/orthopaedic-physiotherapy` }],
    scripts: [breadcrumbLd(PHYSIO_CRUMB, { name: "Orthopaedic Physiotherapy", path: "/services/orthopaedic-physiotherapy" })],
  }),
});

function OrthopaedicPage() {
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
        intro={<>Recovery is measurable. Progress is visible. Pain-free living is the goal.</>}
        items={OUTCOMES}
        icons={[<Compass />, <HandMetal />, <ShieldCheck />, <Activity />, <Sparkles />]}
      />
      <ExploreMoreServices currentSlug="ortho" />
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
          <Sparkles className="w-8 h-8 md:w-10 md:h-10" /> Orthopaedic Physiotherapy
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
          Pain is a Message.
          <br />
          <span className="relative inline-block">
            We Listen Before We Treat.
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
            When the body hurts, life adjusts. You sit differently. Walk
            cautiously. Avoid stairs. Skip workouts. Pain quietly negotiates
            your potential.
          </p>
          <p>
            At Kinesphere, orthopaedic physiotherapy focuses on understanding
            why pain exists, not just where it is felt.{" "}
            <span className="text-[color:var(--ink)]">
              We address the root, not just the symptom.
            </span>{" "}
            Because joints don&apos;t fail overnight. They deteriorate through
            imbalance, overload and neglect.
          </p>
          <p>
            Through assessment and movement analysis we identify joint
            restrictions, muscular imbalances and faulty movement patterns.
            Treatment combines manual therapy with targeted exercise to restore
            mobility, strength and confidence.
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

        <ServiceHeroPhoto slug="ortho" />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <StatCard n={1000} suffix="+" label="Patients Treated" reduced={reduced} />
          <StatCard n={10} suffix="" label="Years in the Fitness & Wellness Industry" reduced={reduced} />
          <StatCard n={3} suffix="" label="Locations" reduced={reduced} />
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
  "Shoulder stiffness",
  "Tendon inflammation",
  "Post-fracture weakness",
  "Joint replacement recovery",
  "Degenerative joint conditions",
  "Postural overload",
];

const CONDITIONS = [
  "Back and neck pain",
  "Knee ligament injuries",
  "Ankle sprains",
  "Post-fracture stiffness",
  "Degenerative joint conditions",
  "Rotator cuff & shoulder injuries",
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
          Restoring movement. Relieving pain.
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
          Orthopaedic conditions arise when the musculoskeletal system is
          stressed beyond its capacity. Whether recovering from surgery or
          managing chronic pain, the goal is always the same: return to
          pain-free, unrestricted movement.
        </p>

        <div className="mt-16 grid gap-10 lg:grid-cols-2 text-left">
          <SymptomPills label="Symptoms we see" items={SYMPTOMS} />
          <ConditionsList label="Conditions we treat" items={CONDITIONS} />
        </div>
      </div>
    </section>
  );
}

/* ─────────── PROGRAMS ─────────── */
const PROGRAMS = [
  {
    icon: Dumbbell,
    title: "Athletes and Fitness Enthusiasts",
    body: "Ligament injuries, overuse syndromes, return-to-play conditioning.",
  },
  {
    icon: Stethoscope,
    title: "Post-Surgical Rehabilitation",
    body: "ACL reconstruction, rotator cuff repair, joint replacement recovery.",
  },
  {
    icon: HeartPulse,
    title: "Chronic Pain Management",
    body: "Back and neck pain, arthritis, joint degeneration.",
  },
  {
    icon: ShieldCheck,
    title: "Fracture Rehabilitation",
    body: "Immobilization recovery, bone healing support.",
  },
  {
    icon: Users,
    title: "Preventive Care",
    body: "Posture-related pain, sedentary stiffness, workplace strain.",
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
          Care built around your injury, not a template.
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
    title: "Detailed Biomechanical Assessment",
    body: "Through assessment and movement analysis we identify joint restrictions, muscular imbalances and postural and biomechanical faults.",
  },
  {
    icon: Waves,
    title: "Pain Management",
    body: "Release pain with modalities like dry needling and cupping therapy, followed by manual therapy and soft tissue mobilisation.",
  },
  {
    icon: Target,
    title: "Defining Goals",
    body: "Your goals guide the journey. We co-create a recovery plan that is realistic, safe and empowering, based on your specific needs.",
  },
  {
    icon: Zap,
    title: "Structured Strength & Mobility Programming",
    body: "Progressive overload with compound movement retraining, stability and motor control drills, and gradual functional loading reintroduction.",
  },
  {
    icon: LineChart,
    title: "Long-Term Reinforcement",
    body: "We integrate corrective exercises into daily life and training routines, ensuring you do not return to the habits that created the injury.",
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
          How we help you heal.
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-white/70 leading-relaxed">
          Every orthopaedic condition is different, from acute injuries to
          chronic degenerative conditions. We identify the underlying cause,
          correct biomechanical imbalances and build lasting solutions, pairing
          hands-on therapy with exercise-based rehabilitation.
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
  "Reduced Pain",
  "Improved Mobility",
  "Stronger Joints",
  "Functional Capacity",
  "Confident Movement",
];


/* ─────────── EXTRA CARE ─────────── */
const EXTRAS = [
  {
    icon: ShieldCheck,
    title: "Manual Therapy & Pain Modalities",
    body: "Dry needling, cupping, soft tissue mobilisation and joint manipulation, used deliberately to unlock movement so the strength work can actually take hold.",
  },
  {
    icon: Activity,
    title: "Return-To-Load Programming",
    body: "Progressive overload, compound movement retraining and motor control drills that rebuild capacity beyond where it was before the injury.",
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
          Beyond the pain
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
          Hands-on relief. Strength that holds.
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
  { icon: Dumbbell, label: "Strength & Conditioning" },
  { icon: Star, label: "1000+ Patients Treated" },
  { icon: Trophy, label: "10 Years in Fitness & Wellness" },
  { icon: ShieldCheck, label: "Post-Surgical Rehab" },
  { icon: HeartPulse, label: "Manual Therapy" },
  { icon: Brain, label: "Movement Analysis" },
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
          Pain is a message.{" "}
          <span className="text-accent">Let&apos;s answer it properly.</span>
        </h2>
        <p className="mt-6 text-xl text-white/75">
          Move freely. Train fully. Live without negotiating.
        </p>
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