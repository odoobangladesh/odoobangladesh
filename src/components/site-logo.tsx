import Link from "next/link";
import { siteConfig } from "@/lib/site";

const KIT = "/odoo-bangladesh-Primary-brand-kit/odoo-bd-brand/assets/logo";

const LOGO = {
  primary: `${KIT}/logo-primary.svg`,
  primaryReversed: `${KIT}/logo-primary-reversed.svg`,
  primaryMonoInk: `${KIT}/logo-primary-mono-ink.svg`,
  primaryMonoWhite: `${KIT}/logo-primary-mono-white.svg`,
  stacked: `${KIT}/logo-stacked.svg`,
  stackedReversed: `${KIT}/logo-stacked-reversed.svg`,
  stackedMonoInk: `${KIT}/logo-stacked-mono-ink.svg`,
  stackedMonoWhite: `${KIT}/logo-stacked-mono-white.svg`,
  symbol: `${KIT}/logo-symbol.svg`,
  symbolBold: `${KIT}/logo-symbol.svg`,
  symbolReversed: `${KIT}/logo-symbol-reversed.svg`,
  symbolMonoInk: `${KIT}/logo-symbol-mono-ink.svg`,
  symbolMonoWhite: `${KIT}/logo-symbol-mono-white.svg`,
  wordmark: `${KIT}/logo-wordmark.svg`,
  wordmarkReversed: `${KIT}/logo-wordmark-reversed.svg`,
  wordmarkMonoInk: `${KIT}/logo-wordmark-mono-ink.svg`,
  wordmarkMonoWhite: `${KIT}/logo-wordmark-mono-white.svg`,
  badge: `${KIT}/badge.svg`,
} as const;

export type SiteLogoVariant =
  | "horizontal"
  | "icon"
  | "wordmark"
  | "stacked";

export type SiteLogoTone = "color" | "monoGreen" | "monoBlack" | "onDark";

type SiteLogoProps = {
  variant?: SiteLogoVariant;
  /**
   * `onDark` → reversed lockup on Ink panels; mono-white on green / photo panels.
   * `monoGreen` / `monoBlack` → mono-ink (print / stamps on light).
   */
  tone?: SiteLogoTone;
  priority?: boolean;
  className?: string;
  /** Empty alt when a parent link already names the brand. */
  decorative?: boolean;
  /** Prefer bold petals for ~16–32px icon slots. */
  boldIcon?: boolean;
  /**
   * When `tone="onDark"`, use mono-white (coloured / photo panels) instead of
   * the reversed asset (Ink backgrounds).
   */
  monoOnDark?: boolean;
};

const INTRINSIC: Record<SiteLogoVariant, { width: number; height: number }> = {
  horizontal: { width: 260, height: 40 },
  icon: { width: 36, height: 36 },
  wordmark: { width: 220, height: 32 },
  stacked: { width: 240, height: 124 },
};

/** Full lockup min ~120px wide per brand kit; symbol alone min 24px (16px bold). */
const DEFAULT_CLASS: Record<SiteLogoVariant, string> = {
  horizontal: "h-9 w-auto min-w-[120px] sm:h-10",
  icon: "h-9 w-9 sm:h-10 sm:w-10",
  wordmark: "h-7 w-auto sm:h-8",
  stacked: "h-16 w-auto sm:h-[4.5rem]",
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
    if (monoInk) return LOGO.primaryMonoInk;
    return LOGO.primary;
  }
  if (variant === "icon") {
    if (darkReversed) return LOGO.symbolReversed;
    if (darkMono) return LOGO.symbolMonoWhite;
    if (monoInk) return LOGO.symbolMonoInk;
    if (boldIcon) return LOGO.symbolBold;
    return LOGO.symbol;
  }
  if (variant === "wordmark") {
    if (darkReversed) return LOGO.wordmarkReversed;
    if (darkMono) return LOGO.wordmarkMonoWhite;
    if (monoInk) return LOGO.wordmarkMonoInk;
    return LOGO.wordmark;
  }
  if (darkReversed) return LOGO.stackedReversed;
  if (darkMono) return LOGO.stackedMonoWhite;
  if (monoInk) return LOGO.stackedMonoInk;
  return LOGO.stacked;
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
  /** Dark / ink bands: reversed colour lockup (never full-colour on deep-green bands). */
  onDark?: boolean;
  priority?: boolean;
  onNavigate?: () => void;
};

/**
 * Header: full-colour primary on sm+, symbol-only on phones (&lt;120px / &lt;sm).
 * Footer (`onDark`): reversed primary for contrast on Ink.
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
