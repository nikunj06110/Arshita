"use client";

import React, { useRef, useState } from "react";
import { Button, type ButtonProps } from "@animate-ui/react/primitives/buttons/button";
import { useReducedMotionPref, useSyncedScroll } from "./LenisProvider";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Genuine content reveal synced to Lenis's virtual scroll position.
 * Transitions smoothly over 400ms ease-in-out and renders immediately under
 * prefers-reduced-motion.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();
  const [revealed, setRevealed] = useState(false);

  const checkVisibility = () => {
    if (revealed || reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.9) {
      setRevealed(true);
    }
  };

  React.useEffect(() => {
    checkVisibility();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  useSyncedScroll(() => {
    checkVisibility();
  }, [revealed, reducedMotion]);

  const isVisible = reducedMotion || revealed;

  return (
    <div
      ref={ref}
      style={
        reducedMotion
          ? undefined
          : {
              transitionProperty: "opacity, transform",
              transitionDuration: "400ms",
              transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
              transitionDelay: `${delayMs}ms`,
            }
      }
      className={`${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      } ${className}`}
    >
      {children}
    </div>
  );
}

type ActionButtonVariant = "primary" | "secondary" | "ghost";

type ActionButtonProps = ButtonProps & {
  variant?: ActionButtonVariant;
  className?: string;
};

/**
 * Spring-animated interactive button powered by Animate UI.
 * Respects prefers-reduced-motion by disabling scale micro-interactions.
 */
export function ActionButton({
  variant = "primary",
  className = "",
  ...props
}: ActionButtonProps) {
  const reducedMotion = useReducedMotionPref();

  const variantClasses: Record<ActionButtonVariant, string> = {
    primary:
      "bg-[#2F6B4F] text-white hover:bg-[#245640]",
    secondary:
      "bg-[#CEE9D6] text-[#1C1C18] hover:bg-[#B2CDBB]",
    ghost:
      "bg-transparent text-[#1C1C18] border border-[#1C1C18]/20 hover:bg-[#CEE9D6]/60",
  };

  const mergedClassName = `inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 cursor-pointer select-none ${variantClasses[variant]} ${className}`;

  return (
    <Button
      {...(props as ButtonProps)}
      hoverScale={reducedMotion ? 1 : 1.03}
      tapScale={reducedMotion ? 1 : 0.97}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className={mergedClassName}
    />
  );
}
