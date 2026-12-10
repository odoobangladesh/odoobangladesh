import { ImageResponse } from "next/og";
import { brandColors } from "@/lib/brand";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

/** Rickshaw rosette — matches Direction C symbol in the logo kit. */
function RickshawRosette({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      aria-hidden
      style={{ flex: "none" }}
    >
      <g transform="translate(28 28)">
        <ellipse rx={7} ry={20} fill={brandColors.vermilion} />
        <ellipse
          rx={7}
          ry={20}
          fill={brandColors.turquoise}
          transform="rotate(60)"
        />
        <ellipse
          rx={7}
          ry={20}
          fill={brandColors.yellow}
          transform="rotate(120)"
        />
        <circle r={6} fill={brandColors.white} />
      </g>
    </svg>
  );
}

export function renderOgImage({
  title,
  label = "Guide",
}: {
  title: string;
  label?: string;
}) {
  const safeTitle = title.slice(0, 120);
  const safeLabel = label.slice(0, 40);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: brandColors.ink,
          color: brandColors.white,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          <RickshawRosette size={48} />
          Odoo Bangladesh
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 16px",
              borderRadius: 999,
              background: brandColors.turquoiseDeep,
              color: brandColors.white,
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            {safeLabel}
          </div>
          <div
            style={{
              fontSize: safeTitle.length > 70 ? 48 : 58,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              maxWidth: 980,
            }}
          >
            {safeTitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: brandColors.cream,
            fontSize: 22,
          }}
        >
          <span>Community learning portal</span>
          <span>odoobangladesh.com</span>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

export function ogImagePath(title: string, label: string): string {
  const params = new URLSearchParams({ title, label });
  return `/og?${params.toString()}`;
}