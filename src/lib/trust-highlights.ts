export type TrustHighlight = {
  id: string;
  title: string;
  summary: string;
  kind: "workshop" | "community";
  href: string;
  external?: boolean;
  cta: string;
};

/**
 * Honest trust signals only — no invented customers or named case studies.
 * No public operator branding; workshop / community items stay educational.
 */
export const trustHighlights: TrustHighlight[] = [
  {
    id: "workshop-accounting",
    title: "Accounting workshop pattern",
    summary:
      "Community sessions walk finance teams through chart-of-accounts and VAT reporting questions before any sales conversation.",
    kind: "workshop",
    href: "/events",
    cta: "See upcoming sessions",
  },
  {
    id: "workshop-functional",
    title: "Functional training open house",
    summary:
      "Learners and L&D sponsors review syllabus outcomes and practice paths without committing to a commercial package.",
    kind: "workshop",
    href: "/training",
    cta: "Explore training pathways",
  },
  {
    id: "community-guides",
    title: "Ungated learning guides",
    summary:
      "Module, industry, and comparison guides stay readable without sign-up. Ask for contact details only when you request consultation or downloads we send.",
    kind: "community",
    href: "/learning-center",
    cta: "Open the learning center",
  },
];
