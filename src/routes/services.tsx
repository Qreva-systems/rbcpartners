import { createFileRoute } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { services } from "@/lib/content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — RBC Partners" },
      { name: "description", content: "Financial management systems, accounting design, internal controls, budgeting, reporting, audit support, and business process optimization." },
      { property: "og:title", content: "RBC Partners Services" },
      { property: "og:description", content: "Comprehensive financial advisory and consulting services for organizations seeking stronger governance and performance." },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <Section className="pt-24 md:pt-32">
        <Eyebrow>Our Services</Eyebrow>
        <h1 className="max-w-3xl text-5xl leading-tight text-navy md:text-6xl">
          Comprehensive financial advisory and consulting services.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          We deliver integrated advisory solutions designed to strengthen financial operations,
          improve governance, and create a foundation for sustainable growth.
        </p>

        <div className="mt-16 space-y-px bg-border">
          {services.map((s, i) => (
            <article key={s.title} className="grid gap-6 bg-ivory p-8 md:grid-cols-[auto_1fr_2fr] md:gap-10 md:p-10">
              <span className="font-display text-2xl text-gold md:text-3xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display text-2xl leading-tight text-navy md:text-3xl">
                {s.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">{s.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
