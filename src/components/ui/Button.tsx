import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type CommonProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]";

const variants: Record<NonNullable<CommonProps["variant"]>, string> = {
  primary:
    "bg-[var(--brand)] text-black hover:bg-[var(--brand_2)] shadow-[var(--shadow)]",
  secondary:
    "bg-white/10 text-white hover:bg-white/15 border border-white/15",
  ghost: "text-white/80 hover:text-white hover:bg-white/10",
};

const sizes: Record<NonNullable<CommonProps["size"]>, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: React.ComponentPropsWithoutRef<"button"> & CommonProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  href,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof Link>, "href"> &
  CommonProps & { href: string }) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

