import { Link } from "@tanstack/react-router";

export function CtaBand() {
  return (
    <section className="bg-navy px-6 py-20 text-primary-foreground md:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <span className="gold-rule mb-6" />
        <h2 className="text-4xl leading-tight md:text-5xl">
          Let's Build Stronger Financial Foundations Together
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/80">
          Whether you are strengthening internal controls, redesigning accounting processes,
          preparing for growth, or implementing new reporting frameworks, RBC Partners is ready
          to help. Partner with us to create systems that improve accountability, support better
          decisions, and position your organization for long-term success.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            to="/registrations"
            className="rounded-sm bg-gold px-7 py-3 text-sm font-medium text-navy transition-colors hover:bg-gold-soft"
          >
            Start Registration
          </Link>
          <Link
            to="/contact"
            className="rounded-sm border border-primary-foreground/30 px-7 py-3 text-sm font-medium text-primary-foreground transition-colors hover:border-gold hover:text-gold"
          >
            Contact Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
