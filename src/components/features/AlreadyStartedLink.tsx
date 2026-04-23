"use client";

import { useMemo } from "react";
import Link from "next/link";

import { loadProfileFromSession, toJourneyQuery } from "@/lib/profile";

export function AlreadyStartedLink({
  className,
}: {
  className?: string;
}) {
  const href = useMemo(() => {
    if (typeof window === "undefined") return "/onboarding";
    const profile = loadProfileFromSession();
    return profile ? `/journey?${toJourneyQuery(profile)}` : "/onboarding";
  }, []);

  return (
    <Link href={href} className={className}>
      Already started? View journey
    </Link>
  );
}
