"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { Card } from "@/components/ui/Card";
import { BackToMyJourneyLink } from "@/components/features/BackToMyJourneyLink";
import { EducationNote } from "@/components/ui/EducationNote";
import { pollingDaySteps } from "@/content/catalog";

export default function PollingDayPage() {
  const steps = pollingDaySteps;
  const [index, setIndex] = useState(0);
  const step = useMemo(() => steps[index]!, [steps, index]);
  const progressLabel = `${index + 1} / ${steps.length}`;

  function jumpTo(nextIndex: number) {
    setIndex(Math.max(0, Math.min(nextIndex, steps.length - 1)));
  }

  function next() {
    setIndex((i) => Math.min(i + 1, steps.length - 1));
  }
  function prev() {
    setIndex((i) => Math.max(i - 1, 0));
  }
  function reset() {
    setIndex(0);
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-12">
      <div className="space-y-8">
        <div className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Polling-day walkthrough
          </h1>
          <p className="text-sm leading-6 text-foreground/80">
            A simple, visual click-through of what typically happens.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <EducationNote className="text-sm text-foreground/70" />
            <BackToMyJourneyLink className="w-fit" />
          </div>
        </div>

        <Card>
          <div className="space-y-3">
            <div className="text-sm font-semibold">Steps</div>
            <nav
              aria-label="Polling day steps"
              className="-mx-1 overflow-x-auto px-1"
            >
              <ol className="flex min-w-max items-center gap-2">
                {steps.map((s, i) => {
                  const isActive = i === index;
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => jumpTo(i)}
                        aria-current={isActive ? "step" : undefined}
                        className={
                          "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
                          (isActive
                            ? "border-black/20 bg-black/[.03] font-semibold"
                            : "border-black/10 hover:bg-black/[.02]")
                        }
                      >
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-black/10 text-xs font-semibold">
                          {i + 1}
                        </span>
                        <span className="max-w-[14rem] truncate">{s.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-foreground/70">
                Step {progressLabel}
              </div>
              <h2 className="mt-1 text-lg font-semibold">{step.title}</h2>
            </div>
            <button
              type="button"
              onClick={reset}
              className="text-sm font-medium text-foreground/70 hover:text-foreground focus:outline-none focus-visible:underline"
            >
              Start over
            </button>
          </div>

          <p className="mt-3 text-sm leading-6 text-foreground/80">
            {step.body}
          </p>

          {step.checklist ? (
            <div className="mt-4">
              <div className="text-sm font-semibold">Quick checklist</div>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-foreground/80">
                {step.checklist.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={prev}
              disabled={index === 0}
              className="inline-flex h-10 items-center justify-center rounded-full border border-black/10 px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 hover:bg-black/[.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Back
            </button>
            <button
              type="button"
              onClick={next}
              disabled={index === steps.length - 1}
              className="inline-flex h-10 items-center justify-center rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-colors disabled:cursor-not-allowed disabled:opacity-50 hover:bg-foreground/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Next
            </button>
          </div>
        </Card>

        <div className="text-sm text-foreground/70">
          Prefer a personalized roadmap?{" "}
          <Link href="/onboarding" className="font-medium hover:underline">
            Start onboarding
          </Link>
          .
        </div>
      </div>
    </div>
  );
}
