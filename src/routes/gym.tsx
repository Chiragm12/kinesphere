import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal, Stagger } from "@/components/reveal";
import { gymServices, SITE_URL } from "@/lib/site-data";
import { breadcrumbLd, GYM_CRUMB } from "@/lib/seo";
import gymImg from "@/assets/photos/gym-floor.jpg";
import gymAssessmentImg from "@/assets/photos/gym-assessment.jpg";

export const Route = createFileRoute("/gym")({
  component: GymPage,
  head: () => ({
    meta: [
      { title: "Gym & Performance Training in Whitefield | Kinesphere" },
      { name: "description", content: "Strength & conditioning, sports-specific training, and lifestyle/functional programs, informed by physiotherapy assessment." },
      { property: "og:title", content: "Kinesphere Gym | Performance Training" },
      { property: "og:description", content: "Strength is protection. Conditioning is freedom." },
      { property: "og:url", content: `${SITE_URL}/gym` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/gym` }],
    scripts: [breadcrumbLd(GYM_CRUMB)],
  }),
});

function GymPage() {
  return (
    <>
      <PageHero
        eyebrow="Gym & Performance"
        tone="performance"
        image={gymImg}
        title={<>Train like it matters. <span className="text-gradient-brand">Because it does.</span></>}
        subtitle="Programs built by physios and coaches, together, so strength never costs you your body."
      >
        <div className="flex gap-3 flex-wrap">
          <Link to="/contact-us" className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-accent text-accent-foreground font-medium">
            Book Assessment <ArrowRight className="w-4 h-4" />
          </Link>
          <a href="#programs" className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-white/30 hover:border-white transition">
            See programs
          </a>
        </div>
      </PageHero>

      <section id="programs" className="py-24 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-accent font-medium">Programs</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold max-w-3xl text-balance">
              Three programs. All built to protect you first.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
            {gymServices.map((s, i) => {
              const href = "href" in s ? (s as { href: string }).href : undefined;
              const body = (
                <>
                  <div className="text-xs font-mono text-muted-foreground">0{i + 1}</div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-balance">{s.title}</h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.line}</p>
                  </div>
                  <div className="inline-flex items-center gap-1 text-sm font-medium text-[color:var(--clinical)] group-hover:text-accent">
                    Learn more <ArrowUpRight className="w-4 h-4" />
                  </div>
                  <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full gradient-brand opacity-0 group-hover:opacity-20 blur-3xl transition-opacity" />
                </>
              );
              const className =
                "group relative overflow-hidden rounded-3xl border border-border bg-card p-8 min-h-[280px] flex flex-col justify-between";
              return (
                <motion.div
                  key={s.slug}
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                  whileHover={{ y: -6 }}
                >
                  {href ? (
                    <Link to={href} className={className}>
                      {body}
                    </Link>
                  ) : (
                    <article className={className}>{body}</article>
                  )}
                </motion.div>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 lg:py-36 bg-[color:var(--clinical-deep)] text-white">
        <img
          src={gymAssessmentImg}
          alt=""
          aria-hidden
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 bg-[#080D14]/60" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,13,20,0.55),transparent_75%)]" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-[#B2F52D] font-medium">One system</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl md:text-5xl font-semibold text-balance">
              Every program starts with a physiotherapy-grade assessment.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-white/85 text-lg">
              We screen movement, joint history, and load tolerance before we ever program a lift.
              Same team, same building, no handoffs, no guessing.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link to="/physiotherapy" className="group mt-8 inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white text-[#080D14] font-medium hover:bg-[#B2F52D] transition-colors">
              See the clinical side <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}