/**
 * Direction C (Rickshaw art colour) — deployable kit matches `Logo System Odoo Rickshaw` / DirC.
 * @see docs/Branding_Guidlines/Brand Guidelines Odoo Bangladesh (Direction C, Rickshaw Art Colour).md
 * @see public/odoo-bangladesh-Rickshaw-kit-c/README.txt
 */
export const brandKit = {
  base: "/odoo-bangladesh-Rickshaw-kit-c",
  logo: {
    lockupPrimary: "logo-primary.svg",
    lockupReversed: "logo-primary-reversed.svg",
    lockupMono: "logo-primary-mono-ink.svg",
    lockupMonoWhite: "logo-primary-mono-white.svg",
    lockupStacked: "logo-stacked.svg",
    lockupStackedReversed: "logo-stacked-reversed.svg",
    wordmark: "logo-wordmark.svg",
    wordmarkReversed: "logo-wordmark-reversed.svg",
    wordmarkMono: "logo-wordmark-mono-ink.svg",
    symbol: "logo-symbol.svg",
    symbolReversed: "logo-symbol-reversed.svg",
    symbolMono: "logo-symbol-mono-ink.svg",
    symbolMonoWhite: "logo-symbol-mono-white.svg",
    symbolBadge: "badge.svg",
    symbolBold: "logo-symbol-bold.svg",
    favicon: "favicon.svg",
  },
} as const;

export function brandAsset(path: string): string {
  return `${brandKit.base}/${path}`;
}

/** Canonical palette — keep in sync with `public/odoo-bangladesh-Rickshaw-kit-c/tokens.css`. */
export const brandColors = {
  vermilion: "#D7402B",
  turquoise: "#11A5A0",
  yellow: "#F7C23E",
  vermilionDeep: "#B3321F",
  turquoiseDeep: "#0B7A76",
  ink: "#14211D",
  cream: "#FBF3E3",
  white: "#FFFFFF",
  muted: "#3D4D48",
} as const;

/** Official Direction C hex set (guidelines §6.2). Hero FX must only sample from these. */
export const brandPalette = {
  vermilion: brandColors.vermilion,
  turquoise: brandColors.turquoise,
  yellow: brandColors.yellow,
  vermilionDeep: brandColors.vermilionDeep,
  turquoiseDeep: brandColors.turquoiseDeep,
  ink: brandColors.ink,
  cream: brandColors.cream,
  white: brandColors.white,
} as const;

/** Hero atmosphere: turquoise, marigold, vermilion only (§6.2 brand fills). */
export const brandHeroAuroraStops: readonly string[] = [
  brandPalette.turquoise,
  brandPalette.yellow,
  brandPalette.vermilion,
];

/** Decision-hub orb — rosette fills only. */
export const brandHeroOrbColors: readonly string[] = [
  brandPalette.vermilion,
  brandPalette.turquoise,
  brandPalette.yellow,
];