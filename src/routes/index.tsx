import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Section, Eyebrow } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { services, approach, industries, outcomes, whyPoints } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RBC Partners — Advisory, Consulting & Financial Solutions" },
      { name: "description", content: "RBC Partners builds financial systems that strengthen governance, improve performance, and support growth — through accounting design, internal controls, and business process advisory." },
      { property: "og:title", content: "RBC Partners — Advisory, Consulting & Financial Solutions" },
      { property: "og:description", content: "Advisory and consulting firm building financial systems that strengthen governance, improve performance, and support growth." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border/60 bg-ivory">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, var(--navy) 0, transparent 40%), radial-gradient(circle at 80% 60%, var(--gold) 0, transparent 45%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 md:pb-32 md:pt-28">
          <div className="grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr]">
            <div>
              <Eyebrow>Advisory · Consulting · Solutions</Eyebrow>
              <h1 className="text-5xl leading-[1.05] text-navy md:text-6xl lg:text-7xl">
                Building financial systems that strengthen{" "}
                <span className="italic text-navy/90">governance</span>, improve{" "}
                <span className="italic text-navy/90">performance</span>, and support{" "}
                <span className="italic text-navy/90">growth</span>.
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                RBC Partners is a professional advisory and consulting firm that helps
                organizations establish robust financial management frameworks, strengthen
                internal controls, and optimize business processes. We combine deep accounting
                expertise with practical implementation experience to design systems that
                support informed decision-making, regulatory compliance, and sustainable growth.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-navy-deep"
                >
                  Schedule a Consultation <ArrowRight size={16} />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-sm border border-navy/20 px-6 py-3 text-sm font-medium text-navy transition-colors hover:border-gold hover:text-navy"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute -left-6 -top-6 h-24 w-24 border-l-2 border-t-2 border-gold" />
                <div className="absolute -bottom-6 -right-6 h-24 w-24 border-b-2 border-r-2 border-gold" />
                <div className="bg-navy p-10 text-primary-foreground">
                  <p className="font-display text-2xl leading-snug">
                    "Sound financial management is the foundation of every successful organization."
                  </p>
                  <div className="mt-8 flex items-center gap-3">
                    <span className="h-px w-10 bg-gold" />
                    <span className="text-xs uppercase tracking-[0.22em] text-gold">
                      The RBC Principle
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-b border-border/60 bg-stone/50">
        <div className="mx-auto max-w-5xl px-6 py-8 text-center">
          <p className="text-sm leading-relaxed text-navy/80 md:text-base">
            Trusted advisors to organizations seeking{" "}
            <span className="font-semibold text-navy">stronger financial oversight</span>,{" "}
            <span className="font-semibold text-navy">efficient operations</span>, and{" "}
            <span className="font-semibold text-navy">reporting frameworks</span> that support
            strategic decision-making.
          </p>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.25fr]">
          <div>
            <Eyebrow>About RBC Partners</Eyebrow>
            <h2 className="text-4xl leading-tight text-navy md:text-5xl">
              Advisory expertise rooted in financial excellence.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              At RBC Partners, we believe that sound financial management is the foundation of
              every successful organization. Our team brings extensive experience in designing
              financial management frameworks and ensuring that technology solutions align with
              accounting standards, governance requirements, and management reporting needs.
            </p>
            <p>
              We work closely with our clients to understand how their organizations operate,
              identify areas for improvement, and implement practical solutions that enhance
              efficiency, accountability, and control.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-navy hover:text-gold">
              Learn more about our firm <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </Section>

      {/* SERVICES */}
      <Section className="bg-stone/40 border-y border-border/60">
        <div className="max-w-3xl">
          <Eyebrow>Our Services</Eyebrow>
          <h2 className="text-4xl leading-tight text-navy md:text-5xl">
            Comprehensive financial advisory and consulting services.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            We deliver integrated advisory solutions designed to strengthen financial
            operations, improve governance, and create a foundation for sustainable growth.
          </p>
        </div>
        <div className="mt-14 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="group flex flex-col bg-ivory p-7 transition-colors hover:bg-card"
            >
              <span className="font-display text-xs uppercase tracking-[0.22em] text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl text-navy">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* APPROACH */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <div className="md:sticky md:top-28 md:self-start">
            <Eyebrow>Our Approach</Eyebrow>
            <h2 className="text-4xl leading-tight text-navy md:text-5xl">
              A structured approach to delivering results.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Our methodology ensures every engagement is grounded in operational realities,
              stakeholder needs, and measurable outcomes.
            </p>
          </div>
          <ol className="relative space-y-8 border-l border-border pl-8">
            {approach.map((step) => (
              <li key={step.n} className="relative">
                <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-gold bg-ivory">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-2xl text-gold">{step.n}</span>
                  <h3 className="font-display text-xl text-navy">{step.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* WHY */}
      <section className="bg-navy px-6 py-24 text-primary-foreground">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <span className="h-px w-8 bg-gold" /> Why RBC Partners
            </div>
            <h2 className="text-4xl leading-tight md:text-5xl">
              Why organizations choose RBC Partners.
            </h2>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {whyPoints.map((p) => (
              <li key={p} className="flex items-start gap-4 border-t border-white/10 pt-5">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gold/20 text-gold">
                  <Check size={14} />
                </span>
                <p className="text-base leading-relaxed text-primary-foreground/85">{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* INDUSTRIES */}
      <Section>
        <div className="max-w-3xl">
          <Eyebrow>Industries We Support</Eyebrow>
          <h2 className="text-4xl leading-tight text-navy md:text-5xl">
            Serving organizations across diverse sectors.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Our experience enables us to support organizations across a range of industries and
            operating environments.
          </p>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((label) => (
            <div
              key={label}
              className="group flex items-center gap-3 border border-border bg-card px-5 py-5 transition-colors hover:border-gold"
            >
              <span className="h-1.5 w-1.5 flex-none rotate-45 bg-gold" />
              <span className="font-display text-base text-navy">{label}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* OUTCOMES */}
      <Section className="bg-stone/40 border-y border-border/60">
        <div className="max-w-3xl">
          <Eyebrow>Client Outcomes</Eyebrow>
          <h2 className="text-4xl leading-tight text-navy md:text-5xl">
            Delivering measurable impact.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Our work is designed to create lasting improvements that strengthen both financial
            performance and operational effectiveness.
          </p>
        </div>
        <div className="mt-12 grid gap-px bg-border md:grid-cols-3">
          {outcomes.map((o, i) => (
            <div key={o} className="bg-ivory p-7">
              <span className="font-display text-3xl text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-base leading-relaxed text-navy">{o}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
