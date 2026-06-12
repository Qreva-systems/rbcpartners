import { createFileRoute } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { industries, outcomes } from "@/lib/content";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries — RBC Partners" },
      { name: "description", content: "RBC Partners serves corporates, NGOs, financial institutions, donor-funded projects, family-owned businesses, and public-sector entities." },
      { property: "og:title", content: "Industries Served by RBC Partners" },
      { property: "og:description", content: "Advisory across corporate, NGO, financial, public-sector, and SME environments." },
    ],
  }),
  component: Industries,
});

function Industries() {
  return (
    <>
      <Section className="pt-24 md:pt-32">
        <Eyebrow>Industries We Support</Eyebrow>
        <h1 className="max-w-3xl text-5xl leading-tight text-navy md:text-6xl">
          Serving organizations across diverse sectors.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Our experience enables us to support organizations across a range of industries and
          operating environments.
        </p>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
          {industries.map((label) => (
            <div
              key={label}
              className="flex items-center gap-4 border border-border bg-card p-6 transition-colors hover:border-gold"
            >
              <span className="h-2 w-2 flex-none rotate-45 bg-gold" />
              <span className="font-display text-xl text-navy">{label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-stone/40 border-y border-border/60">
        <Eyebrow>Client Outcomes</Eyebrow>
        <h2 className="max-w-2xl text-4xl leading-tight text-navy md:text-5xl">
          Delivering measurable impact across every engagement.
        </h2>
        <ul className="mt-12 grid gap-px bg-border md:grid-cols-3">
          {outcomes.map((o, i) => (
            <li key={o} className="bg-ivory p-7">
              <span className="font-display text-3xl text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-base leading-relaxed text-navy">{o}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
