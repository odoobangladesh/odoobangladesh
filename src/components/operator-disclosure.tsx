import { siteConfig } from "@/lib/site";

/** Public Odoo independence chip — Direction C guidelines §4. */
export function DisclosureChip({ className = "" }: { className?: string }) {
  return (
    <p
      className={`text-[length:var(--text-body)] leading-[var(--leading-body)] text-ink ${className}`.trim()}
    >
      Independent community platform · Not affiliated with Odoo S.A.
    </p>
  );
}

/** Footer legal line — operator + trademark (Direction C guidelines §4). */
export function FooterDisclosure({ className = "" }: { className?: string }) {
  return (
    <p
      className={`text-[length:var(--text-body)] leading-[var(--leading-body)] text-on-brand ${className}`.trim()}
    >
      Operated by {siteConfig.operator.name}. Odoo is a trademark of Odoo S.A.
    </p>
  );
}

/** Package / consultation / lead pages — services operator (Direction C guidelines §4). */
export function ServiceDisclosure({ className = "" }: { className?: string }) {
  return (
    <p
      className={`text-[length:var(--text-body)] leading-[var(--leading-body)] ${className || "text-ink-muted"}`.trim()}
    >
      Implementation services on this page are provided by{" "}
      {siteConfig.operator.name.replace(/ Limited$/, "")}.
    </p>
  );
}
