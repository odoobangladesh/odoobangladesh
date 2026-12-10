/**
 * Direction A (Bangla letter ও).
 * @see docs/Branding_Guidlines/BRAND-BOOK-DIRECTION-A.md
 * @see public/odoo-bangladesh-direction-a-kit/odoo-bd-direction-a/assets
 */
export const brandKit = {
  base: "/odoo-bangladesh-direction-a-kit/odoo-bd-direction-a/assets/logo",
  logo: {
    lockupPrimary: "lockup-primary.svg",
    lockupReversed: "lockup-reversed.svg",
    lockupMono: "lockup-mono.svg",
    mark: "mark.svg",
    markReversed: "mark-reversed.svg",
    markMono: "mark-mono.svg",
    favicon: "favicon.svg",
  },
} as const;

export function brandAsset(path: string): string {
  return `${brandKit.base}/${path}`;
}

/** Canonical palette — keep in sync with the Direction A kit tokens. */
export const brandColors = {
  navy: "#17305C",
  saffron: "#F2B134",
  ink: "#14211D",
  paper: "#F4F1E8",
  navyTint: "#E3E8F1",
  white: "#FFFFFF",
} as const;

/** Hero atmosphere may only sample the Direction A palette. Saffron stays a small spark. */
export const brandPalette = {
  navy: brandColors.navy,
  saffron: brandColors.saffron,
  ink: brandColors.ink,
  paper: brandColors.paper,
  navyTint: brandColors.navyTint,
  white: brandColors.white,
} as const;

export const brandHeroAuroraStops: readonly string[] = [
  brandPalette.navy,
  brandPalette.saffron,
  brandPalette.navyTint,
];

/** Decision-hub orb — navy field with a saffron spark. */
export const brandHeroOrbColors: readonly string[] = [
  brandPalette.navy,
  brandPalette.saffron,
  brandPalette.navyTint,
];
