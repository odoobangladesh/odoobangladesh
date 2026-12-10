/**
 * Odoo Bangladesh Primary brand kit (v1).
 * @see docs/Branding_Guidlines/BRAND-BOOK-Primary.md
 */
export const brandKit = {
  base: "/odoo-bangladesh-Primary-brand-kit/odoo-bd-brand/assets",
  logo: {
    lockupPrimary: "logo/lockup-primary.svg",
    lockupReversed: "logo/lockup-reversed.svg",
    lockupMono: "logo/lockup-mono.svg",
    symbol: "logo/symbol.svg",
    symbolReversed: "logo/symbol-reversed.svg",
    symbolMono: "logo/symbol-mono.svg",
    symbolBadge: "logo/symbol-badge.svg",
    favicon: "logo/favicon.svg",
  },
} as const;

export function brandAsset(path: string): string {
  return `${brandKit.base}/${path}`;
}

/** Canonical palette — keep in sync with `assets/tokens.json`. */
export const brandColors = {
  green: "#0B5D4B",
  marigold: "#E8A33D",
  ink: "#14211D",
  paper: "#F7F5EF",
  mist: "#E4EDE9",
  muted: "#3D4D48",
} as const;