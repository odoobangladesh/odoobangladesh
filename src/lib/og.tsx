import { ImageResponse } from "next/og";
import { brandColors } from "@/lib/brand";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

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
          background: `linear-gradient(145deg, ${brandColors.ink} 0%, ${brandColors.green} 62%, ${brandColors.green} 100%)`,
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          <p style={{ display: "flex", position: "relative", width: 48, height: 48 }}>
            <span
              style={{
                position: "absolute",
                left: 0,
                bottom: 0,
                width: 14,
                height: 14,
                borderRadius: 4,
                background: "#FFFFFF",
              }}
            />
            <span
              style={{
                position: "absolute",
                left: 18,
                bottom: 18,
                width: 14,
                height: 14,
                borderRadius: 4,
                background: "#FFFFFF",
              }}
            />
            <span
              style={{
                position: "absolute",
                right: 0,
                top: 0,
                width: 14,
                height: 14,
                borderRadius: 4,
                background: brandColors.marigold,
              }}
            />
          </p>
          Odoo Bangladesh
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 16px",
              borderRadius: 999,
              background: "rgba(247, 245, 239, 0.16)",
              color: brandColors.paper,
              fontSize: 22,
              fontWeight: 500,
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
            color: brandColors.paper,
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