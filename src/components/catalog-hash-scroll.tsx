"use client";

import { useEffect } from "react";

/** Scroll to the Learning Center catalog when arriving with #browse-catalog or a search query. */
export function CatalogHashScroll({
  targetId = "browse-catalog",
  force = false,
}: {
  targetId?: string;
  force?: boolean;
}) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!force && window.location.hash !== `#${targetId}`) return;

    const id = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(id);
  }, [targetId, force]);

  return null;
}
