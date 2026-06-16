import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "gold-outline";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-head text-sm font-bold tracking-[0.01em] whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]";

const variants: Record<Variant, string> = {
  primary:
    "bg-[linear-gradient(90deg,#c9973b_0%,#e6b85c_100%)] text-[#150e00] hover:-translate-y-0.5 hover:shadow-[0_14px_38px_var(--color-gold-glow)]",
  ghost:
    "border border-line-strong text-t1 hover:-translate-y-0.5 hover:border-gold-border hover:bg-white/[0.04] hover:text-gold-lt",
  "gold-outline":
    "border-[1.5px] border-gold-border text-gold hover:-translate-y-0.5 hover:bg-gold-dim",
};

interface BaseProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

type ButtonAsLink = BaseProps & {
  href: string;
};

type ButtonAsButton = BaseProps &
  Pick<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "disabled" | "onClick" | "form"> & {
    href?: undefined;
  };

/** Зовнішні посилання (http, mailto, tel) рендеряться як <a>, внутрішні — через next/link. */
const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", className, children } = props;
  const classes = cn(base, variants[variant], className);

  if (props.href !== undefined) {
    if (isExternal(props.href)) {
      return (
        <a href={props.href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      form={props.form}
      className={classes}
    >
      {children}
    </button>
  );
}

/** Стрілка-іконка для CTA (як у кнопках оригіналу). */
export function ArrowIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <path
        d="M1 6.5h11M6.5 1.5l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
