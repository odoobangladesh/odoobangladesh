import { InquiryForm } from "@/components/inquiry-form";

type Interest =
  | "erp-assessment"
  | "implementation-guidance"
  | "talk-to-specialist"
  | "functional-training"
  | "technical-training"
  | "company-training"
  | "webinar"
  | "care-plan";

/** End-of-page consultation form for commercial surfaces. */
export function ConsultationBand({
  title = "Request a consultation",
  description = "Share your context. Our team reviews business enquiries and replies with next steps.",
  defaultInterest = "erp-assessment",
  defaultPackage,
}: {
  title?: string;
  description?: string;
  defaultInterest?: Interest;
  defaultPackage?: string;
}) {
  return (
    <section className="consultation-band mt-12">
      <div className="consultation-band-inner">
        <h2 className="font-display text-lg font-semibold tracking-tight text-ink md:text-xl">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl text-[length:var(--text-body)] leading-[var(--leading-body)] text-ink-muted">
          {description}
        </p>
        <div className="mt-6 max-w-xl">
          <InquiryForm
            defaultInterest={defaultInterest}
            defaultPackage={defaultPackage}
          />
        </div>
      </div>
    </section>
  );
}
