"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { Card } from "@/components/ui/Card";
import { EducationNote } from "@/components/ui/EducationNote";
import Link from "next/link";
import { goalOptions, roleOptions } from "@/content/catalog";
import type { GoalId, UserProfile, UserRole } from "@/lib/types";
import { saveProfileToSession, toJourneyQuery } from "@/lib/profile";

export default function OnboardingPage() {
  const router = useRouter();

  const [role, setRole] = useState<UserRole | "">("");
  const [goals, setGoals] = useState<GoalId[]>([]);

  const canContinue = role !== "";

  const selectedRole = useMemo(
    () => roleOptions.find((r) => r.id === role) ?? null,
    [role],
  );

  function toggleGoal(goal: GoalId) {
    setGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal],
    );
  }

  function onContinue() {
    if (!role) return;
    const profile: UserProfile = { role, goals };
    saveProfileToSession(profile);
    router.push(`/journey?${toJourneyQuery(profile)}`);
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-12">
      <div className="space-y-8">
        <div className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Start your VotePath
          </h1>
          <p className="text-sm leading-6 text-foreground/80">
            Choose a role, then we’ll generate a personalized election roadmap.
          </p>
          <EducationNote className="text-sm text-foreground/70" />
        </div>

        <Card>
          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold">Who are you?</legend>
            <div className="space-y-2">
              {roleOptions.map((option) => (
                <label
                  key={option.id}
                  className="flex cursor-pointer items-start gap-3 rounded-lg border border-black/10 px-3 py-3 transition-colors hover:bg-black/[.02] focus-within:ring-2 focus-within:ring-foreground/20"
                >
                  <input
                    type="radio"
                    name="role"
                    className="mt-1"
                    checked={role === option.id}
                    onChange={() => setRole(option.id)}
                  />
                  <span className="block">
                    <span className="block text-sm font-semibold">
                      {option.label}
                    </span>
                    <span className="mt-0.5 block text-sm text-foreground/75">
                      {option.description}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </Card>

        <Card>
          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold">
              What do you want to understand?
            </legend>
            <p className="text-sm text-foreground/75">
              Optional—pick any that apply.
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {goalOptions.map((goal) => (
                <label
                  key={goal.id}
                  className="flex cursor-pointer items-center gap-3 rounded-lg border border-black/10 px-3 py-2 transition-colors hover:bg-black/[.02] focus-within:ring-2 focus-within:ring-foreground/20"
                >
                  <input
                    type="checkbox"
                    checked={goals.includes(goal.id)}
                    onChange={() => toggleGoal(goal.id)}
                  />
                  <span className="text-sm">{goal.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </Card>

        {selectedRole ? (
          <p className="text-sm text-foreground/70">
            You selected: <span className="font-medium">{selectedRole.label}</span>
          </p>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onContinue}
            disabled={!canContinue}
            className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-colors disabled:cursor-not-allowed disabled:opacity-50 hover:bg-foreground/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Generate my roadmap
          </button>
          <Link
            href="/"
            className="text-sm font-medium text-foreground/80 hover:text-foreground focus:outline-none focus-visible:underline"
          >
            Back to landing
          </Link>
        </div>
      </div>
    </div>
  );
}
