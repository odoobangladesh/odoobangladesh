import Link from "next/link";
import { brandColors } from "@/lib/brand";
import { siteConfig } from "@/lib/site";

export type SiteLogoVariant = "horizontal" | "icon" | "wordmark" | "stacked";

export type SiteLogoTone = "color" | "monoGreen" | "monoBlack" | "onDark";

type SiteLogoProps = {
  variant?: SiteLogoVariant;
  /** `onDark` → reversed lockup for Navy. One-colour tones drop the saffron ring. */
  tone?: SiteLogoTone;
  /** Inline mark does not fetch. Accepted so existing call sites stay valid. */
  priority?: boolean;
  className?: string;
  decorative?: boolean;
  boldIcon?: boolean;
  monoOnDark?: boolean;
};

type MarkTone = "primary" | "reversed" | "mono";

const TONE = {
  primary: {
    disc: brandColors.navy,
    ring: brandColors.saffron,
    letter: brandColors.white,
    word: brandColors.ink,
    showRing: true,
  },
  reversed: {
    disc: brandColors.white,
    ring: brandColors.saffron,
    letter: brandColors.navy,
    word: brandColors.white,
    showRing: true,
  },
  mono: {
    disc: brandColors.ink,
    ring: "none",
    letter: brandColors.paper,
    word: brandColors.ink,
    showRing: false,
  },
} as const;

const LATIN_FAMILY = "var(--font-jakarta), Inter, system-ui, sans-serif";
const BANGLA_FAMILY =
  "var(--font-hind), var(--font-noto-bengali), 'Noto Sans Bengali', sans-serif";

function resolveTone(tone: SiteLogoTone): MarkTone {
  if (tone === "onDark") return "reversed";
  if (tone === "monoBlack" || tone === "monoGreen") return "mono";
  return "primary";
}

/** Navy disc, saffron ring, Hind Siliguri ও. Matches the Direction A mark.svg geometry. */
function Mark({ tone, size = 96 }: { tone: MarkTone; size?: number }) {
  const paint = TONE[tone];
  const r = size / 2;
  return (
    <g>
      <circle cx={r} cy={r} r={r} fill={paint.disc} />
      {paint.showRing ? (
        <circle
          cx={r}
          cy={r}
          r={size * (44.7 / 96)}
          fill="none"
          stroke={paint.ring}
          strokeWidth={size * (6.5 / 96)}
        />
      ) : null}
      <text
        x={r}
        y={size * (66 / 96)}
        textAnchor="middle"
        lang="bn"
        fill={paint.letter}
        fontSize={size * (52 / 96)}
        fontWeight={600}
        style={{ fontFamily: BANGLA_FAMILY }}
      >
        ও
      </text>
    </g>
  );
}

function Word({
  tone,
  x,
  y,
  size,
  anchor = "start",
  children,
}: {
  tone: MarkTone;
  x: number;
  y: number;
  size: number;
  anchor?: "start" | "middle";
  children: string;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill={TONE[tone].word}
      fontSize={size}
      fontWeight={700}
      letterSpacing={-0.02 * size}
      style={{ fontFamily: LATIN_FAMILY }}
    >
      {children}
    </text>
  );
}

const INTRINSIC: Record<SiteLogoVariant, { width: number; height: number }> = {
  horizontal: { width: 380, height: 100 },
  icon: { width: 96, height: 96 },
  wordmark: { width: 280, height: 96 },
  stacked: { width: 240, height: 200 },
};

/** Full lockup min 120px wide. Mark alone from 32px; favicon may go to 16px. */
const DEFAULT_CLASS: Record<SiteLogoVariant, string> = {
  horizontal: "h-9 w-auto min-w-[120px] sm:h-10",
  icon: "h-9 w-9 sm:h-10 sm:w-10",
  wordmark: "h-9 w-auto min-w-[120px] sm:h-10",
  stacked: "h-auto w-[200px]",
};

function LogoSvg({
  variant,
  tone,
  className,
  decorative,
}: {
  variant: SiteLogoVariant;
  tone: MarkTone;
  className: string;
  decorative: boolean;
}) {
  const size = INTRINSIC[variant];
  const labelled = decorative
    ? { "aria-hidden": true as const }
    : { role: "img" as const, "aria-label": siteConfig.name };

  if (variant === "icon") {
    return (
      <svg
        viewBox="0 0 96 96"
        width={96}
        height={96}
        className={className}
        {...labelled}
      >
        <Mark tone={tone} />
      </svg>
    );
  }

  if (variant === "wordmark") {
    return (
      <svg
        viewBox="0 0 280 96"
        width={280}
        height={96}
        className={className}
        {...labelled}
      >
        <Word tone={tone} x={0} y={40} size={44}>
          Odoo
        </Word>
        <Word tone={tone} x={0} y={88} size={44}>
          Bangladesh
        </Word>
      </svg>
    );
  }

  if (variant === "stacked") {
    return (
      <svg
        viewBox="0 0 240 200"
        width={240}
        height={200}
        className={className}
        {...labelled}
      >
        <g transform="translate(72 0)">
          <Mark tone={tone} />
        </g>
        <Word tone={tone} x={120} y={140} size={32} anchor="middle">
          Odoo
        </Word>
        <Word tone={tone} x={120} y={180} size={32} anchor="middle">
          Bangladesh
        </Word>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 380 100"
      width={size.width}
      height={size.height}
      className={className}
      {...labelled}
    >
      <g transform="translate(0 4) scale(0.9167)">
        <Mark tone={tone} />
      </g>
      <Word tone={tone} x={110} y={44} size={44}>
        Odoo
      </Word>
      <Word tone={tone} x={110} y={90} size={44}>
        Bangladesh
      </Word>
    </svg>
  );
}

export function SiteLogo({
  variant = "horizontal",
  tone = "color",
  className,
  decorative = false,
}: SiteLogoProps) {
  const sizing = className?.trim() ? className.trim() : DEFAULT_CLASS[variant];

  return (
    <LogoSvg
      variant={variant}
      tone={resolveTone(tone)}
      className={sizing}
      decorative={decorative}
    />
  );
}

type SiteBrandLockupProps = {
  onDark?: boolean;
  priority?: boolean;
  onNavigate?: () => void;
};

/**
 * Header: primary lockup on sm+, mark-only on narrow viewports.
 * Footer (`onDark`): reversed lockup, for Navy.
 */
export function SiteBrandLockup({
  onDark = false,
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
          decorative
        />
      ) : (
        <>
          <SiteLogo
            variant="horizontal"
            tone={tone}
            className="hidden h-10 w-auto min-w-[120px] sm:block lg:h-11"
            decorative
          />
          <SiteLogo
            variant="icon"
            tone={tone}
            className="h-9 w-9 sm:hidden"
            decorative
          />
        </>
      )}
    </Link>
  );
}
