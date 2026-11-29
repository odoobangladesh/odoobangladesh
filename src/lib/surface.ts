/**
 * Audience flex surfaces (Branding_Guidline §3.1).
 * Same Quiet Premium tokens; density / warmth / CTA weight change by page job.
 * Client-safe — do not import server-only modules here.
 */
export type Surface = "learn" | "docs" | "commercial" | "bridge";

/** Mirrors content collections without importing server-only `content.ts`. */
export type SurfaceCollection =
  | "blog"
  | "landings"
  | "modules"
  | "industries"
  | "comparisons"
  | "training-functional"
  | "training-technical"
  | "resources";

const COST_LANDINGS = [
  "/odoo-implementation-cost-bangladesh",
  "/odoo-pricing-bangladesh",
] as const;

/** Paths that show desktop sticky CTA (conversion chrome). */
export const COMMERCIAL_PREFIXES = [
  "/packages",
  "/industries",
  "/comparisons",
  "/pricing-guide",
  ...COST_LANDINGS,
  "/odoo-partners-bangladesh",
  "/odoo-for-garments-industry",
  "/odoo-accounting-bangladesh",
  "/open-source-erp-bangladesh",
  "/odoo-vs-erpnext",
] as const;

const LEARN_PREFIXES = [
  "/learning-center",
  "/knowledge-hub",
  "/training",
  "/odoo-career-guide",
  "/events",
  "/odoo-community-bangladesh",
  "/odoo-functional-training",
  "/odoo-technical-training",
] as const;

const DOCS_PREFIXES = [
  "/modules",
  "/resources",
  "/blog",
  "/developer-resources",
  "/implementation-guide",
  "/faq",
  "/forum",
] as const;

export function surfaceForCollection(
  collection: SurfaceCollection,
): Surface {
  switch (collection) {
    case "training-functional":
    case "training-technical":
      return "learn";
    case "industries":
    case "landings":
      return "commercial";
    case "comparisons":
    case "modules":
    case "resources":
    case "blog":
    default:
      return "docs";
  }
}

export function isCommercialPath(pathname: string): boolean {
  return COMMERCIAL_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

export function surfaceForPath(pathname: string): Surface {
  if (pathname === "/" || pathname === "/bn" || pathname.startsWith("/bn/")) {
    return "bridge";
  }
  if (pathname === "/about" || pathname === "/partners") {
    return "bridge";
  }
  if (pathname === "/contact" || pathname.startsWith("/contact/")) {
    return "commercial";
  }
  if (isCommercialPath(pathname)) {
    // Comparisons stay research-first visually (precise docs) while sticky CTA
    // still treats them as commercial conversion paths.
    if (
      pathname === "/comparisons" ||
      pathname.startsWith("/comparisons/")
    ) {
      return "docs";
    }
    return "commercial";
  }
  if (
    LEARN_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))
  ) {
    return "learn";
  }
  if (
    DOCS_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))
  ) {
    return "docs";
  }
  return "bridge";
}
