"use client";

import { useEffect, type ReactNode } from "react";
import { restoreHomeAnchor } from "@/shared/ui/site-nav-link";
import { useViewportLayout } from "@/shared/lib/use-viewport-layout";

export function HomeResponsiveContent({ initial, children }: { initial: ReactNode; children: ReactNode }) {
  const ready = useViewportLayout() !== null;

  useEffect(() => {
    if (!ready || !window.location.hash) return;
    // The server-rendered and interactive sections have different heights.
    // Wait until nested viewport hooks mount the matching anchor target.
    let latterFrame = 0;
    const frame = requestAnimationFrame(() => {
      latterFrame = requestAnimationFrame(restoreHomeAnchor);
    });
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(latterFrame);
    };
  }, [ready]);

  return ready ? children : initial;
}
