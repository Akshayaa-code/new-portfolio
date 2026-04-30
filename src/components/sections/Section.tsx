import * as React from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-16 sm:py-20", className)}>
      <Container>
        <div className="mb-8 max-w-2xl">
          {eyebrow ? (
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--brand)]">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-3 font-[var(--font-display)] text-3xl tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-3 text-base leading-7 text-white/65">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </Container>
    </section>
  );
}

