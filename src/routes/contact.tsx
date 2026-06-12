import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Section, Eyebrow } from "@/components/site/Section";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact RBC Partners — Schedule a Consultation" },
      { name: "description", content: "Book a consultation with RBC Partners to discuss financial systems, internal controls, reporting, or business transformation." },
      { property: "og:title", content: "Contact RBC Partners" },
      { property: "og:description", content: "Let's build stronger financial foundations together. Reach our advisory team." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <Section className="pt-24 md:pt-32">
      <div className="grid gap-16 md:grid-cols-[1.1fr_1fr]">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="text-5xl leading-tight text-navy md:text-6xl">
            Let's build stronger financial foundations together.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Whether you are strengthening internal controls, redesigning accounting processes,
            preparing for growth, or implementing new reporting frameworks, RBC Partners is
            ready to help.
          </p>

          <ul className="mt-10 space-y-5 text-sm">
            <li className="flex items-start gap-4">
              <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center bg-navy text-gold">
                <Mail size={16} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Email</p>
                <p className="mt-1 text-base text-navy">info@rbcpartners.com</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center bg-navy text-gold">
                <Phone size={16} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Phone</p>
                <p className="mt-1 text-base text-navy">+1 (000) 000-0000</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center bg-navy text-gold">
                <MapPin size={16} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Office Hours</p>
                <p className="mt-1 text-base text-navy">Monday – Friday, 9:00 – 17:00</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="border border-border bg-card p-8 md:p-10">
          {sent ? (
            <div className="flex h-full min-h-[300px] flex-col items-start justify-center">
              <span className="gold-rule mb-4" />
              <h2 className="font-display text-3xl text-navy">Thank you.</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A member of our advisory team will be in touch within one business day to
                schedule your consultation.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-5"
            >
              <h2 className="font-display text-2xl text-navy">Book a Consultation</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="name" required />
                <Field label="Organization" name="org" />
              </div>
              <Field label="Email" type="email" name="email" required />
              <Field label="Phone" name="phone" />
              <div>
                <label className="text-xs font-medium uppercase tracking-[0.16em] text-navy/70">
                  How can we help?
                </label>
                <textarea
                  required
                  rows={5}
                  className="mt-2 w-full border border-border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-navy-deep"
              >
                Submit Inquiry <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-medium uppercase tracking-[0.16em] text-navy/70">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full border border-border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold"
      />
    </div>
  );
}
