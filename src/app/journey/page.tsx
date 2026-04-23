import Link from "next/link";

import { Card } from "@/components/ui/Card";
import { goalOptions, roleOptions } from "@/content/catalog";
import { buildJourneyPlan } from "@/lib/ai";
import { parseGoals, parseUserRole } from "@/lib/profile";
import type { UserProfile } from "@/lib/types";
import { JourneySessionGate } from "@/app/journey/JourneySessionGate";
import { JourneyHeader } from "@/components/journey/JourneyHeader";
import { JourneySummary } from "@/components/journey/JourneySummary";
import { Timeline } from "@/components/journey/Timeline";
import { Roadmap } from "@/components/journey/Roadmap";
import { getCivicInsight } from "@/lib/google/gemini";

type NextStep = {
  title: string;
  body: string;
  href: string;
};

function buildRecommendedNextSteps(profile: UserProfile): NextStep[] {
  const steps: NextStep[] = [];
  const add = (step: NextStep) => {
    if (steps.some((s) => s.href === step.href)) return;
    steps.push(step);
  };

  const goals = new Set(profile.goals);

  if (goals.has("feel-confident")) {
    add({
      title: "Practice polling day",
      body: "Run the click-through so the flow feels familiar.",
      href: "/polling-day",
    });
  }

  if (goals.has("help-someone")) {
    add({
      title: "Try a common scenario",
      body: "Use “what happens if…” to rehearse real-world issues.",
      href: "/scenarios",
    });
  }

  if (goals.has("register") || goals.has("understand-timeline")) {
    add({
      title: "Scan the timeline",
      body: "Open the interactive timeline and expand the phases that matter most.",
      href: "#timeline",
    });
  }

  if (goals.has("run-as-candidate")) {
    add({
      title: "Focus on nomination + campaigning",
      body: "In the roadmap, review what typically becomes required once you’re a candidate.",
      href: "#roadmap",
    });
  }

  if (goals.has("work-the-election")) {
    add({
      title: "Review polling-day operations",
      body: "Use the walkthrough as a process overview, then cross-check local procedures.",
      href: "/polling-day",
    });
  }

  if (steps.length < 2) {
    if (profile.role === "candidate") {
      add({
        title: "Start with the roadmap",
        body: "Work through the step-by-step checklist in order.",
        href: "#roadmap",
      });
    } else if (profile.role === "polling-volunteer") {
      add({
        title: "Run the polling-day walkthrough",
        body: "Use it as a neutral, high-level flow of what happens.",
        href: "/polling-day",
      });
    } else {
      add({
        title: "Build confidence quickly",
        body: "Start with polling day, then explore scenarios if questions come up.",
        href: "/polling-day",
      });
    }
  }

  if (steps.length < 3) {
    add({
      title: "Debunk common myths",
      body: "Quick neutral clarifications that help you avoid misinformation traps.",
      href: "/myths",
    });
  }

  return steps.slice(0, 3);
}

export default function JourneyPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return <JourneyPageInner searchParams={searchParams} />;
}

async function JourneyPageInner({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const roleValue = Array.isArray(params.role) ? params.role[0] : params.role;
  const goalsValue = Array.isArray(params.goals)
    ? params.goals[0]
    : params.goals;
  const role = parseUserRole(roleValue);
  const goals = parseGoals(goalsValue);

  if (!role) {
    return <JourneySessionGate />;
  }

  const profile: UserProfile = { role, goals };
  const plan = buildJourneyPlan(profile);
  const roleLabel = roleOptions.find((r) => r.id === role)?.label ?? "Selected role";
  const goalLabels = goalOptions
    .filter((g) => goals.includes(g.id))
    .map((g) => g.label);
  const recommended = buildRecommendedNextSteps(profile);
  const aiInsight = await getCivicInsight(roleLabel, "Election Journey", goalLabels);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:py-16">
      <div className="space-y-12 sm:space-y-16">
        <JourneyHeader roleLabel={roleLabel} />

        <JourneySummary
          roleLabel={roleLabel}
          goalLabels={goalLabels}
          recommended={recommended}
          aiInsight={aiInsight}
        />

        <Timeline phases={plan.phases} />

        <Roadmap roadmap={plan.roadmap} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <h2 className="text-base font-semibold">Try a walkthrough</h2>
            <p className="mt-1 text-sm leading-6 text-foreground/75">
              Practice polling day as a simple click-through.
            </p>
            <Link
              href="/polling-day"
              className="mt-3 inline-flex text-sm font-semibold underline-offset-4 hover:underline"
            >
              Open polling-day simulator
            </Link>
          </Card>
          <Card>
            <h2 className="text-base font-semibold">Explore “what happens if…”</h2>
            <p className="mt-1 text-sm leading-6 text-foreground/75">
              Branching scenario helper for common problems.
            </p>
            <Link
              href="/scenarios"
              className="mt-3 inline-flex text-sm font-semibold underline-offset-4 hover:underline"
            >
              Open scenario helper
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
