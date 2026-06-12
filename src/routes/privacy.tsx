import { createFileRoute } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/site/Section";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — RBC Partners" },
      { name: "description", content: "How RBC Partners collects, uses, and protects information from clients and visitors." },
      { property: "og:title", content: "RBC Partners Privacy Policy" },
      { property: "og:description", content: "Our commitments to confidentiality, data protection, and responsible information handling." },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <Section className="pt-24 md:pt-32">
      <Eyebrow>Legal</Eyebrow>
      <h1 className="text-5xl leading-tight text-navy md:text-6xl">Privacy Policy</h1>
      <div className="mt-10 max-w-3xl space-y-6 text-base leading-relaxed text-muted-foreground">
        <p>
          RBC Partners is committed to protecting the privacy and confidentiality of all
          information entrusted to us by clients, prospective clients, and visitors to our
          website.
        </p>
        <h2 className="pt-4 font-display text-2xl text-navy">Information We Collect</h2>
        <p>
          We collect only the information necessary to respond to inquiries, deliver engagement
          services, and comply with professional and regulatory obligations. This may include
          name, organization, contact details, and information voluntarily shared during
          consultations.
        </p>
        <h2 className="pt-4 font-display text-2xl text-navy">How We Use Information</h2>
        <p>
          Information is used solely for the purposes for which it was provided: responding to
          inquiries, delivering advisory services, and maintaining ongoing professional
          relationships. We do not sell or share personal information with third parties for
          marketing purposes.
        </p>
        <h2 className="pt-4 font-display text-2xl text-navy">Confidentiality</h2>
        <p>
          All client information is treated with strict professional confidentiality in
          accordance with applicable accounting and advisory standards.
        </p>
        <h2 className="pt-4 font-display text-2xl text-navy">Contact</h2>
        <p>
          For questions about this policy or how your information is handled, please contact us
          at info@rbcpartners.com.
        </p>
      </div>
    </Section>
  );
}
