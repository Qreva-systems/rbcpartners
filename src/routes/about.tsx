import { createFileRoute } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { whyPoints } from "@/lib/content";
import { Check } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About RBC Partners — Financial Advisory Firm" },
      { name: "description", content: "RBC Partners brings deep expertise in financial management frameworks, governance, and reporting — helping leaders build systems for long-term success." },
      { property: "og:title", content: "About RBC Partners" },
      { property: "og:description", content: "Advisory expertise rooted in financial excellence — designing systems that enable confident decisions." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <Section className="pt-24 md:pt-32">
        <Eyebrow>About RBC Partners</Eyebrow>
        <h1 className="max-w-3xl text-5xl leading-tight text-navy md:text-6xl">
          Advisory expertise rooted in financial excellence.
        </h1>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              At RBC Partners, we believe that sound financial management is the foundation of
              every successful organization.
            </p>
            <p>
              Our team brings extensive experience in designing financial management frameworks
              and ensuring that technology solutions align with accounting standards, governance
              requirements, and management reporting needs.
            </p>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              We work closely with our clients to understand how their organizations operate,
              identify areas for improvement, and implement practical solutions that enhance
              efficiency, accountability, and control.
            </p>
            <p>
              Whether supporting a growing enterprise, a complex institution, or an organization
              undergoing transformation, our focus remains the same: helping leaders build
              systems that enable confident decisions and long-term success.
            </p>
          </div>
        </div>
      </Section>

      <section className="bg-navy px-6 py-24 text-primary-foreground">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <span className="h-px w-8 bg-gold" /> Why RBC Partners
            </div>
            <h2 className="text-4xl leading-tight md:text-5xl">
              The principles that guide our work.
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

      <CtaBand />
    </>
  );
}
