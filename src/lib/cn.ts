import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Об'єднує умовні класи та коректно дедуплікує конфліктні Tailwind-утиліти. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
