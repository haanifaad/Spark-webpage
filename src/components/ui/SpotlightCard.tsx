"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Interactive card combining a cursor-tracking radial spotlight sheen
 * with subtle spring-damped 3D perspective tilt.
 */
export function SpotlightCard({
  children,
  className,
  tilt = true,
}: {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: MouseEvent<HTMLDivElement>) {
    const rect = currentTarget.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    mouseX.set(px);
    mouseY.set(py);
    if (tilt && !prefersReduced && rect.width > 0 && rect.height > 0) {
      const nx = (px / rect.width - 0.5) * 2;
      const ny = (py / rect.height - 0.5) * 2;
      rawRotateX.set(-ny * 2.6);
      rawRotateY.set(nx * 2.6);
    }
  }

  function handleMouseLeave() {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt && !prefersReduced
          ? { rotateX, rotateY, transformPerspective: 900 }
          : undefined
      }
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e0e13]/80 p-6 transition-colors duration-300 hover:border-[#ff5a1f]/35 will-change-transform",
        className,
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(255, 90, 31, 0.16), transparent 72%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
