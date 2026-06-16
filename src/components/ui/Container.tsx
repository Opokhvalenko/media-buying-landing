import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/** Центрований контейнер max-width:1240px з горизонтальними відступами (як в оригіналі). */
export function Container({ children, className }: ContainerProps) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-6", className)}>{children}</div>;
}
