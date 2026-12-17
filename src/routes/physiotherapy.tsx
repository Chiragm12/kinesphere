import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero } from "@/components/page-hero";
import { Reveal, Stagger } from "@/components/reveal";
import { physioServices, sportsConditions, sportsOutcomes, sportsFaq, SITE_URL } from "@/lib/site-data";
import { breadcrumbLd, PHYSIO_CRUMB } from "@/lib/seo";
import physioImg from "@/assets/photos/svc-neuro.jpg";
import sportsImg from "@/assets/photos/svc-sports.jpg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const MotionLink = motion.create(Link);

export const Route = createFileRoute("/physiotherapy")({
  component: PhysioPage,
  head: () => ({
    meta: [
      { title: "Physiotherapy in Whitefield, Bangalore | Kinesphere" },
      { name: "description", content: "Evidence-based physiotherapy in Whitefield, Bangalore. Neuro, sports, pediatric, women's health, geriatric and orthopaedic rehab." },
      { property: "og:title", content: "Physiotherapy | Kinesphere Bangalore" },
      { property: "og:description", content: "Where recovery meets performance. The clinical side." },
      { property: "og:url", content: `${SITE_URL}/physiotherapy` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/physiotherapy` }],
    scripts: [breadcrumbLd(PHYSIO_CRUMB)],
  }),
});

function PhysioPage() {
  return (
    <>
      <PageHero
        eyebrow="Physiotherapy"
        tone="clinical"
        image={physioImg}
        title={<>Where recovery meets performance. <span className="text-gradient-brand">The clinical side.</span></>}
        subtitle="Most clinics fix pain. Most gyms push hard. We do both, thoughtfully."
      >
        <Link to="/contact-us" className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-accent text-accent-foreground font-medium">
          Book Appointment <ArrowRight className="w-4 h-4" />
        </Link>
      </PageHero>

      <section className="py-24 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl font-semibold max-w-3xl text-balance">
              Six focused practices. One evidence-based system.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {physioServices.map((s, i) => (
              <MotionLink
                key={s.slug}
                to={s.href}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 min-h-[240px] flex flex-col justify-between"
              >
                <div className="text-xs font-mono text-muted-foreground">0{i + 1}</div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-balance">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.line}</p>
                </div>
                <div className="inline-flex items-center gap-1 text-sm font-medium text-[color:var(--clinical)] group-hover:text-accent">
                  Learn more <ArrowUpRight className="w-4 h-4" />
                </div>
              </MotionLink>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="sports" className="py-24 lg:py-36 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-start">
          <Reveal>
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <img src={sportsImg} alt="Sports physiotherapy at Kinesphere" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-xs uppercase tracking-[0.25em] text-accent font-medium">Featured: Sports Physiotherapy</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight text-balance">
                Athletes don't just heal. They perform again.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Our sports physiotherapy specialists in Bangalore understand the demands of competition.
                From acute injury management to post-surgical ACL rehab and return-to-sport protocols,
                we combine clinical expertise with performance science.
              </p>
            </Reveal>

            <div className="mt-10">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Conditions we treat</div>
              <div className="grid gap-2">
                {sportsConditions.map((c) => (
                  <div key={c} className="flex gap-3 items-start">
                    <span className="mt-2 w-2 h-2 rounded-full bg-accent shrink-0" />
                    <span className="text-sm">{c}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 grid sm:grid-cols-3 gap-3">
              {sportsOutcomes.map((o) => (
                <div key={o.title} className="p-5 rounded-2xl bg-card border border-border">
                  <div className="font-display font-semibold">{o.title}</div>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{o.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Frequently asked</div>
              <Accordion type="single" collapsible>
                {sportsFaq.map((f, i) => (
                  <AccordionItem key={i} value={`i${i}`}>
                    <AccordionTrigger className="text-left font-medium">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      <CrossLink />
    </>
  );
}

function CrossLink() {
  return (
    <section className="py-20 bg-[color:var(--clinical)] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-white/60">Next</p>
          <h3 className="mt-2 font-display text-3xl md:text-4xl font-semibold">
            After rehab? Meet our gym floor.
          </h3>
        </div>
        <Link
          to="/gym"
          className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-accent text-accent-foreground font-medium"
        >
          Explore performance training <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}