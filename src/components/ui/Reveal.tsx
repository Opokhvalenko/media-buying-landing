"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type RevealVariant = "up" | "left" | "right" | "scale";

const hiddenTransform: Record<RevealVariant, string> = {
  up: "translateY(28px)",
  left: "translateX(-28px)",
  right: "translateX(28px)",
  scale: "scale(0.92)",
};

interface RevealProps {
  children: ReactNode;
  /** Напрямок появи. */
  variant?: RevealVariant;
  /** Крок затримки 1–8 (×0.08s), як у оригіналі. */
  delay?: number;
  className?: string;
}

/**
 * Поява елемента при скролі (IntersectionObserver).
 * Поважає prefers-reduced-motion — тоді контент видно одразу без анімації.
 */
export function Reveal({ children, variant = "up", delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -48px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal
      className={cn(
        "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform]",
        className,
      )}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : hiddenTransform[variant],
        transitionDelay: `${delay * 0.08}s`,
      }}
    >
      {children}
    </div>
  );
}
