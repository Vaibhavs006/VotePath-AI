import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-xl border border-black/[0.08] bg-background p-4 shadow-sm sm:p-6 ${className}`}
    >
      {children}
    </section>
  );
}
