import { createFileRoute, Link } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/site/Section";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Building2, CheckCircle, ArrowRight, Clock, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/registrations")({
  head: () => ({
    meta: [
      { title: "CAC Online Registrations — RBC Partners" },
      { name: "description", content: "Submit your Business Name or Company Registration details through our digital, step-by-step corporate registration portal." },
      { property: "og:title", content: "CAC Online Registrations — RBC Partners" },
      { property: "og:description", content: "Fast, digital Business Name and Company/Association Registration portal." },
    ],
  }),
  component: RegistrationsPortal,
});

function RegistrationsPortal() {
  return (
    <div className="bg-ivory min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/60 bg-stone/30 py-16 md:py-20">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 0%, var(--navy) 0, transparent 55%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <div className="flex justify-center">
            <Eyebrow>Online Portal</Eyebrow>
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl leading-tight text-navy md:text-5xl lg:text-6xl font-display">
            Corporate Affairs Commission Registrations
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            RBC Partners simplifies the corporate registration process. Submit your details securely online, preview the document compilation, and let our compliance team handle the rest.
          </p>
        </div>
      </section>

      {/* Grid of Forms */}
      <Section className="py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Card 1: Business Name */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex"
          >
            <Card className="flex flex-col border border-border bg-card hover:border-gold transition-colors duration-300 w-full">
              <CardHeader className="p-8">
                <div className="h-12 w-12 rounded-sm bg-gold/10 flex items-center justify-center text-gold mb-5">
                  <FileText size={24} />
                </div>
                <CardTitle className="font-display text-2xl text-navy">Business Name Registration</CardTitle>
                <CardDescription className="text-muted-foreground text-sm mt-2">
                  Suitable for sole proprietorships, freelancers, and small partnerships looking to register a trading name with CAC.
                </CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8 flex-1">
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground bg-stone/40 px-3 py-1.5 rounded-sm w-fit">
                    <Clock size={12} className="text-gold" /> Setup Time: ~5 minutes
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-navy">Requirements Checklist:</h4>
                    <ul className="space-y-2.5 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle size={15} className="text-gold mt-0.5 flex-none" />
                        <span>Business name (must end with Concepts, Enterprises, Beauty, Fashion, Ventures, Services, Hub, or Biz)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle size={15} className="text-gold mt-0.5 flex-none" />
                        <span>Nature of Business & contact details</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle size={15} className="text-gold mt-0.5 flex-none" />
                        <span>Proprietor details & service address</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle size={15} className="text-gold mt-0.5 flex-none" />
                        <span>NIN Slip copy, Passport Photo, & Signature</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Link to="/business-registration" className="w-full">
                  <Button className="w-full bg-navy hover:bg-navy-deep text-primary-foreground font-medium flex items-center justify-center gap-2 rounded-sm">
                    Start Business Name Form <ArrowRight size={16} />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </motion.div>

          {/* Card 2: Company Registration */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex"
          >
            <Card className="flex flex-col border border-border bg-card hover:border-gold transition-colors duration-300 w-full">
              <CardHeader className="p-8">
                <div className="h-12 w-12 rounded-sm bg-gold/10 flex items-center justify-center text-gold mb-5">
                  <Building2 size={24} />
                </div>
                <CardTitle className="font-display text-2xl text-navy">Company / Association Registration</CardTitle>
                <CardDescription className="text-muted-foreground text-sm mt-2">
                  Suitable for Private Limited Companies (Ltd), Incorporated Trustees, Associations, and larger organizations.
                </CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8 flex-1">
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground bg-stone/40 px-3 py-1.5 rounded-sm w-fit">
                    <Clock size={12} className="text-gold" /> Setup Time: ~15 minutes
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-navy">Requirements Checklist:</h4>
                    <ul className="space-y-2.5 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle size={15} className="text-gold mt-0.5 flex-none" />
                        <span>Company Name & specific/principal activities</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle size={15} className="text-gold mt-0.5 flex-none" />
                        <span>Registered office & head office addresses</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle size={15} className="text-gold mt-0.5 flex-none" />
                        <span>Witness, Secretary, & Director details (NIDs, passports)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle size={15} className="text-gold mt-0.5 flex-none" />
                        <span>Shareholders info, Share allotments & % controls</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle size={15} className="text-gold mt-0.5 flex-none" />
                        <span>Persons with Significant Control (PSC) details</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle size={15} className="text-gold mt-0.5 flex-none" />
                        <span>Authorized Signatures for all active parties</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Link to="/company-registration" className="w-full">
                  <Button className="w-full bg-navy hover:bg-navy-deep text-primary-foreground font-medium flex items-center justify-center gap-2 rounded-sm">
                    Start Company Form <ArrowRight size={16} />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </motion.div>
        </div>

        {/* Informative section below */}
        <div className="mt-16 bg-stone/20 border border-border p-8 rounded-sm grid gap-6 md:grid-cols-3 text-center md:text-left">
          <div className="space-y-2">
            <div className="text-gold flex items-center justify-center md:justify-start gap-2 font-display text-lg font-semibold">
              <ShieldCheck size={20} /> Secure Encryption
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              All personal details, identity slips, and digitized signatures are processed and encrypted using industry standard protocols.
            </p>
          </div>
          <div className="space-y-2 border-y md:border-y-0 md:border-x border-border/80 py-6 md:py-0 md:px-6">
            <div className="text-gold flex items-center justify-center md:justify-start gap-2 font-display text-lg font-semibold">
              <FileText size={20} /> Preview Summary
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              We compile all steps into an interactive summary page before you finalize submission, ensuring accuracy.
            </p>
          </div>
          <div className="space-y-2 md:pl-4">
            <div className="text-gold flex items-center justify-center md:justify-start gap-2 font-display text-lg font-semibold">
              <Building2 size={20} /> Professional Advisory
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Once submitted, RBC Partners advisory and corporate desk reviews the filing files to guarantee error-free submission to CAC.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
