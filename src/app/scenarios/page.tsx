"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { Card } from "@/components/ui/Card";
import { BackToMyJourneyLink } from "@/components/features/BackToMyJourneyLink";
import { EducationNote } from "@/components/ui/EducationNote";
import { scenarios } from "@/content/catalog";
import type { ScenarioId } from "@/lib/types";

export default function ScenariosPage() {
  const defaultScenarioId: ScenarioId =
    scenarios[0]?.id ?? "missing-registration";
  const [scenarioId, setScenarioId] = useState<ScenarioId>(defaultScenarioId);
  const [optionId, setOptionId] = useState("");

  const scenario = useMemo(
    () => scenarios.find((s) => s.id === scenarioId) ?? null,
    [scenarioId],
  );

  const option = useMemo(() => {
    if (!scenario) return null;
    return scenario.options.find((o) => o.id === optionId) ?? null;
  }, [scenario, optionId]);

  const selectedLabel = useMemo(() => {
    if (!scenario) return null;
    const optionLabel = option
      ? scenario.options.find((o) => o.id === option.id)?.label
      : null;
    if (!optionLabel) return null;
    return `${scenario.title} → ${optionLabel}`;
  }, [option, scenario]);

  function onReset() {
    setScenarioId(defaultScenarioId);
    setOptionId("");
    const el = document.getElementById("scenario");
    if (el && "focus" in el) (el as HTMLSelectElement).focus();
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-12">
      <div className="space-y-8">
        <div className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            “What happens if…” helper
          </h1>
          <p className="text-sm leading-6 text-foreground/80">
            Pick a scenario and answer one question to see the next steps.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <EducationNote className="text-sm text-foreground/70" />
            <BackToMyJourneyLink className="w-fit" />
          </div>
        </div>

        <Card>
          <div className="flex items-start justify-between gap-4">
            <div>
              <label className="block text-sm font-semibold" htmlFor="scenario">
                Scenario
              </label>
              <p className="mt-1 text-sm text-foreground/70">
                Step 1 of 2: choose a scenario.
              </p>
            </div>
            <button
              type="button"
              onClick={onReset}
              className="text-sm font-medium text-foreground/70 hover:text-foreground focus:outline-none focus-visible:underline"
            >
              Reset
            </button>
          </div>
          <select
            id="scenario"
            value={scenarioId}
            onChange={(e) => {
              setScenarioId(e.target.value as ScenarioId);
              setOptionId("");
            }}
            className="mt-2 h-11 w-full rounded-lg border border-black/10 bg-background px-3 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {scenarios.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>

          {scenario ? (
            <div className="mt-4 space-y-3">
              <div className="text-sm text-foreground/80">{scenario.prompt}</div>

              {selectedLabel ? (
                <div className="rounded-lg border border-black/10 bg-black/[.02] px-3 py-2 text-sm">
                  <span className="font-semibold">Selected:</span>{" "}
                  <span className="text-foreground/80">{selectedLabel}</span>
                </div>
              ) : null}

              <div>
                <div className="text-sm font-semibold">{scenario.question}</div>
                <p className="mt-1 text-sm text-foreground/70">
                  Step 2 of 2: answer to see the outcome.
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {scenario.options.map((o) => (
                    <label
                      key={o.id}
                      className={
                        "flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-3 transition-colors hover:bg-black/[.02] focus-within:ring-2 focus-within:ring-foreground/20 " +
                        (optionId === o.id
                          ? "border-black/20 bg-black/[.02]"
                          : "border-black/10")
                      }
                    >
                      <input
                        type="radio"
                        name="scenario-option"
                        className="mt-1"
                        checked={optionId === o.id}
                        onChange={() => setOptionId(o.id)}
                      />
                      <span className="text-sm">{o.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {option ? (
                <div className="rounded-lg border border-black/10 bg-black/[.02] p-3">
                  <div className="text-sm font-semibold">{option.outcomeTitle}</div>
                  <p className="mt-1 text-sm leading-6 text-foreground/80">
                    {option.outcomeBody}
                  </p>
                  <div className="mt-3 text-sm font-semibold">Next steps</div>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-foreground/80">
                    {option.nextSteps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-sm text-foreground/70">
                  Select an option to see guidance.
                </p>
              )}
            </div>
          ) : null}
        </Card>

        <div className="text-sm text-foreground/70">
          Want a full roadmap first?{" "}
          <Link href="/onboarding" className="font-medium hover:underline">
            Start onboarding
          </Link>
          .
        </div>
      </div>
    </div>
  );
}
