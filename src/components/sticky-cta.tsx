"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CtaSpark } from "@/components/cta-spark";
import { isCommercialPath } from "@/lib/surface";
import { withStoredUtms } from "@/lib/utm";

type StickyIntent = {
  title: string;
  subtitle: string;
  href: string;
  button: string;
};

const COST_LANDINGS = [
  "/odoo-implementation-cost-bangladesh",
  "/odoo-pricing-bangladesh",
];

function intentForPath(pathname: string | null): StickyIntent {
  const path = pathname ?? "/";

  if (
    path.startsWith("/training") ||
    path.startsWith("/learning-center") ||
    path.startsWith("/knowledge-hub") ||
    path.startsWith("/odoo-career-guide") ||
    path.startsWith("/developer-resources")
  ) {
    const technical = path.startsWith("/training/technical");
    return {
      title: "Training advice",
      subtitle: "Request guidance for your learning path.",
      href: technical
        ? "/contact?interest=technical-training"
        : "/contact?interest=functional-training",
      button: "Request",
    };
  }

  if (
    path.startsWith("/comparisons") ||
    path.startsWith("/pricing-guide") ||
    path.startsWith("/packages") ||
    COST_LANDINGS.some((p) => path === p || path.startsWith(`${p}/`))
  ) {
    const onPackages = path.startsWith("/packages");
    return {
      title: "Talk to Odoo Bangladesh",
      subtitle: onPackages
        ? "Scoped discovery for your package path."
        : "Request guidance on scope and cost.",
      href: "/contact?interest=talk-to-specialist",
      button: onPackages ? "Talk" : "Request",
    };
  }

  if (
    path.startsWith("/resources") ||
    path.startsWith("/implementation-guide") ||
    path.startsWith("/modules") ||
    path.startsWith("/industries")
  ) {
    return {
      title: "Free assessment",
      subtitle: "Request a free ERP assessment.",
      href: "/contact?interest=erp-assessment",
      button: "Request",
    };
  }

  return {
    title: "Need Odoo guidance?",
    subtitle: "Request guidance—educational first.",
    href: "/contact",
    button: "Request",
  };
}

function stickyAllowed(pathname: string | null): boolean {
  const path = pathname ?? "/";
  return path === "/" || isCommercialPath(path);
}

export function StickyCta() {
  const pathname = usePathname();
  const intent = intentForPath(pathname);
  const commercial = isCommercialPath(pathname ?? "/");
  const allowed = stickyAllowed(pathname);
  const [visible, setVisible] = useState(false);
  const [href, setHref] = useState(intent.href);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setHref(withStoredUtms(intent.href));
    });
    return () => cancelAnimationFrame(id);
  }, [intent.href]);

  useEffect(() => {
    if (!allowed) return;

    const hero = document.getElementById("hero");
    const footer = document.querySelector("footer");

    const update = () => {
      const pastHero = hero
        ? window.scrollY > hero.offsetTop + hero.offsetHeight * 0.6
        : window.scrollY > 320;
      const nearFooter = footer
        ? footer.getBoundingClientRect().top < window.innerHeight - 80
        : false;
      const vv = window.visualViewport;
      const keyboardOpen = Boolean(
        vv && vv.height < window.innerHeight * 0.75,
      );
      setVisible(pastHero && !nearFooter && !keyboardOpen);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.visualViewport?.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("resize", update);
    };
  }, [allowed]);

  const show = allowed && visible;

  if (!allowed) {
    return (
      <div
        data-sticky-cta="hidden"
        className="pointer-events-none fixed bottom-0 left-0 right-0 z-40 translate-y-[120%]"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      data-sticky-cta={show ? "visible" : "hidden"}
      className={`sticky-cta-shell fixed bottom-0 left-0 right-0 z-40 transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] ${
        commercial ? "" : "md:hidden"
      } ${
        show ? "translate-y-0" : "pointer-events-none translate-y-[120%]"
      }`}
      aria-hidden={!show}
    >
      <div className="sticky-cta-bar">
        <div className="site-container flex items-center justify-between gap-[var(--space-4)] py-[var(--space-3)]">
          <div className="flex min-w-0 items-center gap-[var(--space-3)]">
            <span className="sticky-cta-mark" aria-hidden="true" />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold tracking-tight text-ink">
                {intent.title}
              </p>
              <p className="mt-0.5 truncate text-xs leading-5 text-ink-muted">
                {intent.subtitle}
              </p>
            </div>
          </div>
          <CtaSpark magnet={false}>
            <Link
              href={href}
              className="btn-primary h-10 shrink-0 px-[var(--space-5)] text-sm"
            >
              {intent.button}
            </Link>
          </CtaSpark>
        </div>
      </div>
    </div>
  );
}
