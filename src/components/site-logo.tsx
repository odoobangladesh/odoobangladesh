import Link from "next/link";
import { brandAsset, brandKit } from "@/lib/brand";
import { siteConfig } from "@/lib/site";

const LOGO = {
  primary: brandAsset(brandKit.logo.lockupPrimary),
  primaryReversed: brandAsset(brandKit.logo.lockupReversed),
  primaryMono: brandAsset(brandKit.logo.lockupMono),
  symbol: brandAsset(brandKit.logo.symbol),
  symbolReversed: brandAsset(brandKit.logo.symbolReversed),
  symbolMono: brandAsset(brandKit.logo.symbolMono),
  badge: brandAsset(brandKit.logo.symbolBadge),
} as const;

export type SiteLogoVariant =
  | "horizontal"
  | "icon"
  | "wordmark"
  | "stacked";

export type SiteLogoTone = "color" | "monoGreen" | "monoBlack" | "onDark";

type SiteLogoProps = {
  variant?: SiteLogoVariant;
  /** `onDark` → reversed lockup on Ink; mono-white uses reversed symbol on coloured panels. */
  tone?: SiteLogoTone;
  priority?: boolean;
  className?: string;
  decorative?: boolean;
  boldIcon?: boolean;
  monoOnDark?: boolean;
};

const INTRINSIC: Record<SiteLogoVariant, { width: number; height: number }> = {
  horizontal: { width: 400, height: 100 },
  icon: { width: 56, height: 56 },
  wordmark: { width: 400, height: 100 },
  stacked: { width: 96, height: 96 },
};

/** Full lockup min ~120px wide; symbol alone min 16px (use badge below ~120px). */
const DEFAULT_CLASS: Record<SiteLogoVariant, string> = {
  horizontal: "h-9 w-auto min-w-[120px] sm:h-10",
  icon: "h-9 w-9 sm:h-10 sm:w-10",
  wordmark: "h-9 w-auto min-w-[120px] sm:h-10",
  stacked: "h-20 w-20 sm:h-24 sm:w-24",
};

function resolveSrc(
  variant: SiteLogoVariant,
  tone: SiteLogoTone,
  boldIcon = false,
  monoOnDark = false,
): string {
  const onDark = tone === "onDark";
  const monoInk = tone === "monoBlack" || tone === "monoGreen";
  const darkReversed = onDark && !monoOnDark;
  const darkMono = onDark && monoOnDark;

  if (variant === "horizontal" || variant === "wordmark") {
    if (darkReversed) return LOGO.primaryReversed;
    if (darkMono) return LOGO.primaryReversed;
    if (monoInk) return LOGO.primaryMono;
    return LOGO.primary;
  }
  if (variant === "icon" || variant === "stacked") {
    if (darkReversed || darkMono) return LOGO.symbolReversed;
    if (monoInk) return LOGO.symbolMono;
    if (boldIcon) return LOGO.badge;
    return LOGO.symbol;
  }
  return LOGO.badge;
}

function Wordmark({ onDark }: { onDark: boolean }) {
  return (
    <span
      className={`font-display text-[length:var(--text-h2)] font-bold leading-[var(--leading-h2)] tracking-[var(--tracking-h1)] ${onDark ? "text-white" : "text-ink"}`}
    >
      <span className="block">Odoo</span>
      <span className="block">Bangladesh</span>
    </span>
  );
}

export function SiteLogo({
  variant = "horizontal",
  tone = "color",
  priority = false,
  className,
  decorative = false,
  boldIcon = false,
  monoOnDark = false,
}: SiteLogoProps) {
  const onDark = tone === "onDark";

  if (variant === "wordmark") {
    return (
      <span className={className?.trim() || "inline-flex"}>
        <Wordmark onDark={onDark} />
      </span>
    );
  }

  if (variant === "stacked") {
    const symbol = resolveSrc(variant, tone, boldIcon, monoOnDark);
    return (
      <span
        className={`inline-flex flex-col items-start gap-3 ${className?.trim() ?? ""}`.trim()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- brand symbol SVG */}
        <img
          src={symbol}
          alt=""
          width={56}
          height={56}
          decoding="async"
          draggable={false}
          className="h-14 w-14"
        />
        <Wordmark onDark={onDark} />
      </span>
    );
  }

  const size = INTRINSIC[variant];
  const src = resolveSrc(variant, tone, boldIcon, monoOnDark);
  const sizing = className?.trim() ? className.trim() : DEFAULT_CLASS[variant];

  return (
    // eslint-disable-next-line @next/next/no-img-element -- brand SVGs from /public; keep crisp at any DPR
    <img
      src={src}
      alt={decorative ? "" : siteConfig.name}
      width={size.width}
      height={size.height}
      decoding="async"
      {...(priority
        ? { fetchPriority: "high" as const }
        : { loading: "lazy" as const })}
      className={sizing}
      draggable={false}
    />
  );
}

type SiteBrandLockupProps = {
  onDark?: boolean;
  priority?: boolean;
  onNavigate?: () => void;
};

/**
 * Header: primary lockup on sm+, symbol-only on narrow viewports.
 * Footer (`onDark`): reversed lockup on Ink.
 */
export function SiteBrandLockup({
  onDark = false,
  priority = false,
  onNavigate,
}: SiteBrandLockupProps) {
  const tone: SiteLogoTone = onDark ? "onDark" : "color";

  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center"
      aria-label={siteConfig.name}
      onClick={onNavigate}
    >
      {onDark ? (
        <SiteLogo
          variant="horizontal"
          tone={tone}
          className="h-9 w-auto min-w-[120px] sm:h-10"
          priority={priority}
          decorative
        />
      ) : (
        <>
          <SiteLogo
            variant="horizontal"
            tone={tone}
            className="hidden h-10 w-auto min-w-[120px] sm:block lg:h-11"
            priority={priority}
            decorative
          />
          <SiteLogo
            variant="icon"
            tone={tone}
            className="h-9 w-9 sm:hidden"
            priority={priority}
            decorative
          />
        </>
      )}
    </Link>
  );
}

export { LOGO };