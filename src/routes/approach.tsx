import { createFileRoute } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { approach } from "@/lib/content";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: [
      { title: "Our Approach — RBC Partners" },
      { name: "description", content: "A seven-step methodology grounded in business process analysis, requirements definition, system design, controls, testing, and change management." },
      { property: "og:title", content: "How RBC Partners Delivers Engagements" },
      { property: "og:description", content: "A structured approach to delivering results — from process analysis through change management and training." },
    ],
  }),
  component: Approach,
});

function Approach() {
  return (
    <>
      <Section className="pt-24 md:pt-32">
        <Eyebrow>Our Approach</Eyebrow>
        <h1 className="max-w-3xl text-5xl leading-tight text-navy md:text-6xl">
          A structured approach to delivering results.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Our methodology ensures that every engagement is grounded in operational realities,
          stakeholder needs, and measurable outcomes.
        </p>

        <ol className="mt-16 grid gap-px bg-border md:grid-cols-2">
          {approach.map((step) => (
            <li key={step.n} className="bg-ivory p-8 md:p-10">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-4xl text-gold">{step.n}</span>
                <h2 className="font-display text-2xl text-navy">{step.title}</h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand />
    </>
  );
}
