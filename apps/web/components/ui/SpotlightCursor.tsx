"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient gold spotlight follower for fine-pointer desktop devices.
 * Respects `prefers-reduced-motion: reduce` and disables on touch screens.
 */
export function SpotlightCursor() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const el = glowRef.current;
    if (!el) return;

    let targetX = -300;
    let targetY = -300;
    let currentX = -300;
    let currentY = -300;
    let visible = false;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        el.style.opacity = "1";
      }
    };

    const handleLeave = () => {
      visible = false;
      el.style.opacity = "0";
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      el.style.transform = `translate3d(${currentX - 130}px, ${currentY - 130}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-40 h-[260px] w-[260px] rounded-full opacity-0 transition-opacity duration-200 hidden md:block"
      style={{
        background:
          "radial-gradient(circle, rgba(186, 145, 53, 0.14) 0%, rgba(186, 145, 53, 0.04) 42%, transparent 72%)",
      }}
    />
  );
}
