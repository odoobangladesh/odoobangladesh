import Link from "next/link";
import { brandAsset, brandKit } from "@/lib/brand";
import { siteConfig } from "@/lib/site";

const LOGO = {
  primary: brandAsset(brandKit.logo.lockupPrimary),
  primaryReversed: brandAsset(brandKit.logo.lockupReversed),
  primaryMono: brandAsset(brandKit.logo.lockupMono),
  primaryMonoWhite: brandAsset(brandKit.logo.lockupMonoWhite),
  stacked: brandAsset(brandKit.logo.lockupStacked),
  stackedReversed: brandAsset(brandKit.logo.lockupStackedReversed),
  wordmark: brandAsset(brandKit.logo.wordmark),
  wordmarkReversed: brandAsset(brandKit.logo.wordmarkReversed),
  wordmarkMono: brandAsset(brandKit.logo.wordmarkMono),
  symbol: brandAsset(brandKit.logo.symbol),
  symbolReversed: brandAsset(brandKit.logo.symbolReversed),
  symbolMono: brandAsset(brandKit.logo.symbolMono),
  symbolMonoWhite: brandAsset(brandKit.logo.symbolMonoWhite),
  badge: brandAsset(brandKit.logo.symbolBadge),
  symbolBold: brandAsset(brandKit.logo.symbolBold),
} as const;

export type SiteLogoVariant =
  | "horizontal"
  | "icon"
  | "wordmark"
  | "stacked";

export type SiteLogoTone = "color" | "monoGreen" | "monoBlack" | "onDark";

type SiteLogoProps = {
  variant?: SiteLogoVariant;
  /** `onDark` → reversed lockup on Ink; mono-white on coloured panels. */
  tone?: SiteLogoTone;
  priority?: boolean;
  className?: string;
  decorative?: boolean;
  boldIcon?: boolean;
  monoOnDark?: boolean;
};

const INTRINSIC: Record<SiteLogoVariant, { width: number; height: number }> = {
  horizontal: { width: 434, height: 116 },
  icon: { width: 56, height: 56 },
  wordmark: { width: 320, height: 116 },
  stacked: { width: 200, height: 200 },
};

/** Full lockup min ~120px wide; symbol alone min 24px (use badge below ~120px). */
const DEFAULT_CLASS: Record<SiteLogoVariant, string> = {
  horizontal: "h-9 w-auto min-w-[120px] sm:h-10",
  icon: "h-9 w-9 sm:h-10 sm:w-10",
  wordmark: "h-9 w-auto min-w-[120px] sm:h-10",
  stacked: "h-20 w-auto sm:h-24",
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

  if (variant === "horizontal") {
    if (darkReversed) return LOGO.primaryReversed;
    if (darkMono) return LOGO.primaryMonoWhite;
    if (monoInk) return LOGO.primaryMono;
    return LOGO.primary;
  }
  if (variant === "wordmark") {
    if (darkReversed || darkMono) return LOGO.wordmarkReversed;
    if (monoInk) return LOGO.wordmarkMono;
    return LOGO.wordmark;
  }
  if (variant === "stacked") {
    if (darkReversed || darkMono) return LOGO.stackedReversed;
    if (monoInk) return LOGO.primaryMono;
    return LOGO.stacked;
  }
  if (variant === "icon") {
    if (darkReversed || darkMono) return LOGO.symbolReversed;
    if (monoInk) return LOGO.symbolMono;
    if (boldIcon) return LOGO.symbolBold;
    return LOGO.symbol;
  }
  return LOGO.badge;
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