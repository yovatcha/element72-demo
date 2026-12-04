"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useMotionTemplate, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.32, 0.72, 0, 1] as const;

interface LensProps {
  children: React.ReactNode;
  zoomFactor?: number;
  lensSize?: number;
  position?: {
    x: number;
    y: number;
  };
  isStatic?: boolean;
  hovering?: boolean;
  setHovering?: (hovering: boolean) => void;
  className?: string;
}

// Magnifying-lens hover effect (Aceternity, adapted to the Element72 system).
// Renders the children twice: the base layer, plus a zoomed copy revealed
// through a circular radial mask that tracks the cursor. Animates only
// opacity / transform via the brand easing — no layout props.
export const Lens: React.FC<LensProps> = ({
  children,
  zoomFactor = 1.6,
  lensSize = 200,
  isStatic = false,
  position = { x: 200, y: 150 },
  hovering,
  setHovering,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const [localIsHovering, setLocalIsHovering] = useState(false);
  const isHovering = hovering !== undefined ? hovering : localIsHovering;
  const setIsHovering = setHovering || setLocalIsHovering;

  const reducedMotion = useReducedMotion();
  const mouseX = useMotionValue(position.x);
  const mouseY = useMotionValue(position.y);
  const origin = useMotionTemplate`${mouseX}px ${mouseY}px`;
  const mask = useMotionTemplate`radial-gradient(circle ${lensSize / 2}px at ${mouseX}px ${mouseY}px, black 100%, transparent 100%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (isStatic || reducedMotion) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
  };

  const zoomLayer = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.58 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="absolute inset-0 z-50 overflow-hidden"
      style={{
        maskImage: mask,
        WebkitMaskImage: mask,
        transformOrigin: origin,
      }}
    >
      <motion.div
        className="absolute inset-0"
        style={{
          transform: `scale(${zoomFactor})`,
          transformOrigin: origin,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden", className)}
      onMouseEnter={event => { handleMouseMove(event); if (!reducedMotion) setIsHovering(true); }}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMouseMove}
    >
      {children}

      {isStatic ? (
        zoomLayer()
      ) : (
        <AnimatePresence>
          {isHovering && !reducedMotion && zoomLayer()}
        </AnimatePresence>
      )}
    </div>
  );
};
