"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Card } from "@/components/ui/Card";
import { loadProfileFromSession, toJourneyQuery } from "@/lib/profile";

export function JourneySessionGate() {
  const router = useRouter();

  const profile = useMemo(() => {
    if (typeof window === "undefined") return null;
    return loadProfileFromSession();
  }, []);

  useEffect(() => {
    if (profile) {
      router.replace(`/journey?${toJourneyQuery(profile)}`);
    }
  }, [profile, router]);

  if (profile) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-10">
        <Card>
          <h1 className="text-xl font-semibold tracking-tight">
            Loading your journey…
          </h1>
          <p className="mt-2 text-sm leading-6 text-foreground/80">
            Checking for a saved role to personalize your roadmap.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <Card>
        <h1 className="text-xl font-semibold tracking-tight">
          Your personalized journey starts with a role
        </h1>
        <p className="mt-2 text-sm leading-6 text-foreground/80">
          Pick a role and we’ll generate a simple roadmap and timeline.
        </p>
        <div className="mt-4 flex items-center gap-3">
          <Link
            href="/onboarding"
            className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-semibold text-background hover:bg-foreground/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
          >
            Choose a role
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-foreground/80 hover:text-foreground focus:outline-none focus-visible:underline"
          >
            Back to landing
          </Link>
        </div>
      </Card>
    </div>
  );
}
