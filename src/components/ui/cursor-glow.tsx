"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = overlayRef.current;
    if (!element) return;

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (isCoarsePointer || prefersReducedMotion) return;

    let rafId: number | null = null;
    let latestX = 0;
    let latestY = 0;

    const applyPosition = () => {
      element.style.setProperty("--spotlight-x", `${latestX}px`);
      element.style.setProperty("--spotlight-y", `${latestY}px`);
      rafId = null;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      latestX = event.clientX;
      latestY = event.clientY;
      element.style.opacity = "1";

      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyPosition);
      }
    };

    const handlePointerLeave = () => {
      element.style.opacity = "0";
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handlePointerLeave,
      );
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="cursor-spotlight pointer-events-none fixed inset-0 z-30"
      style={{
        opacity: 0,
        transition: "opacity 300ms ease",
      }}
    />
  );
}
