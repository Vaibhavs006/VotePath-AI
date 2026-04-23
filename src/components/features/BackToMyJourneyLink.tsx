"use client";

import Link from "next/link";
import { useMemo } from "react";
import { loadProfileFromSession, toJourneyQuery } from "@/lib/profile";

type BackToMyJourneyLinkProps = {
  className?: string;
  variant?: "button" | "link";
};

export function BackToMyJourneyLink({
  className,
  variant = "button",
}: BackToMyJourneyLinkProps) {
  const href = useMemo(() => {
    if (typeof window === "undefined") return "/onboarding";
    const profile = loadProfileFromSession();
    if (!profile) return "/onboarding";
    return `/journey?${toJourneyQuery(profile)}`;
  }, []);

  const base =
    variant === "button"
      ? "inline-flex h-10 items-center rounded-full border border-black/10 bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:bg-black/[.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      : "text-sm font-medium underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  return (
    <Link href={href} className={[base, className].filter(Boolean).join(" ")}>
      Back to my journey
    </Link>
  );
}
