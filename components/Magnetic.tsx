"use client";

import * as React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = HTMLMotionProps<"button"> & {
  strength?: number;
};

/**
 * Magnetic effect is great on desktop, but can feel glitchy on iOS Safari (touch).
 * This hook enables the effect only when the device actually supports hover + fine pointer.
 */
function useCanHoverFinePointer() {
  const [canHover, setCanHover] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);

    update();

    // Safari older versions may not support addEventListener on MediaQueryList
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    } else {
      mq.addListener(update);
      return () => mq.removeListener(update);
    }
  }, []);

  return canHover;
}

export function MagneticButton({
  children,
  className,
  strength = 10,
  ...props
}: Props) {
  const reduceMotion = useReducedMotion();
  const canHover = useCanHoverFinePointer();

  const ref = React.useRef<HTMLButtonElement | null>(null);
  const [xy, setXy] = React.useState({ x: 0, y: 0 });

  function onMove(e: React.MouseEvent<HTMLButtonElement>) {
    // Disable on touch devices / reduced motion
    if (!canHover || reduceMotion) return;

    const el = ref.current;
    if (!el) return;

    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);

    setXy({
      x: (dx / (r.width / 2)) * strength,
      y: (dy / (r.height / 2)) * strength,
    });
  }

  function onLeave() {
    setXy({ x: 0, y: 0 });
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={(e) => {
        onLeave();
        props.onMouseLeave?.(e);
      }}
      onMouseEnter={(e) => {
        props.onMouseEnter?.(e);
      }}
      // Only animate when it’s safe + meaningful
      animate={!canHover || reduceMotion ? undefined : { x: xy.x, y: xy.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.2 }}
      className={cn(
        // touch-manipulation reduces tap delay & weird touch behaviors
        "will-change-transform touch-manipulation",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
