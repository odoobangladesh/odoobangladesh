import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/inquiry-form";
import { ServiceDisclosure } from "@/components/operator-disclosure";
import { SurfaceShell } from "@/components/surface-shell";
import { PageIntro, StepRail } from "@/components/visual-ui";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request ERP Consultation",
  description:
    "Request an Odoo ERP consultation in Bangladesh. Share your context; our team reviews and replies with clear next steps.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <SurfaceShell surface="commercial" className="site-container section-y">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-6">
          <PageIntro
            title="Request ERP consultation"
            description="Use this form for business assessments, package discussions, care plans, webinars, or company training. Student-only learning requests are marked as learner leads and are not pushed as sales SQLs."
          />

          <div className="card-standard mt-6 p-6 text-sm">
            <div className="font-medium text-ink">What happens next</div>
            <div className="mt-4">
              <StepRail
                ariaLabel="What happens next"
                steps={[
                  {
                    title: "Your submission is stored securely for follow-up",
                  },
                  {
                    title:
                      "UTM and page path are kept for advertising attribution",
                  },
                  {
                    title: "Our team reviews commercial fit and budget",
                  },
                  {
                    title:
                      "We reply with next steps — education first, consultation optional",
                  },
                ]}
              />
            </div>
          </div>

          <div className="mt-6 text-sm leading-6 text-ink-muted">
            Prefer packages first?{" "}
            <Link className="btn-tertiary" href="/packages">
              Browse Starter to Enterprise
            </Link>
            .
          </div>
          <ServiceDisclosure className="mt-4" />
        </div>
        <div className="md:col-span-6 contact-form-panel">
          <InquiryForm />
          <p className="mt-3 text-sm leading-6 text-ink-muted">
            Enquiries go to {siteConfig.operator.name}. Expect a reply with
            clear next steps—education first, consultation optional.
          </p>
        </div>
      </div>
    </SurfaceShell>
  );
}
