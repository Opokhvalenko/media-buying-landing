"use client";

import { useEffect, useRef } from "react";

/**
 * Декоративні «орби» з легким parallax-ефектом при скролі.
 * Поважає prefers-reduced-motion (тоді без руху).
 */
export function HeroDecor() {
  const orbA = useRef<HTMLDivElement>(null);
  const orbB = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (orbA.current) orbA.current.style.transform = `translateY(${y * 0.12}px)`;
        if (orbB.current) orbB.current.style.transform = `translateY(${y * 0.08}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={orbA}
        className="pointer-events-none absolute -right-40 -top-[220px] h-[680px] w-[680px] rounded-full blur-[90px]"
        style={{
          background: "radial-gradient(circle, rgba(30,65,170,0.22) 0%, transparent 68%)",
        }}
      />
      <div
        ref={orbB}
        className="pointer-events-none absolute bottom-20 left-[5%] h-[420px] w-[420px] rounded-full blur-[90px]"
        style={{
          background: "radial-gradient(circle, rgba(201,151,59,0.10) 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute left-[38%] top-1/2 h-[280px] w-[280px] rounded-full blur-[90px]"
        style={{
          background: "radial-gradient(circle, rgba(62,114,236,0.12) 0%, transparent 70%)",
        }}
      />
    </>
  );
}
