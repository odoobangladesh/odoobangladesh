import type { ReactNode } from "react";
import type { Surface } from "@/lib/surface";

/** Marks a page tree with audience-flex intensity (presentation only). */
export function SurfaceShell({
  surface,
  children,
  className,
}: {
  surface: Surface;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-surface={surface}
      className={className ? `surface-shell ${className}` : "surface-shell"}
    >
      {children}
    </div>
  );
}
