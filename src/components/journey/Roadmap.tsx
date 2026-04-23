import { Card } from "@/components/ui/Card";
import type { RoadmapStep } from "@/lib/types";

function labelForPhase(phaseId: string): string {
  return phaseId
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function Roadmap({ roadmap }: { roadmap: RoadmapStep[] }) {
  return (
    <div id="roadmap" className="scroll-mt-24">
      <Card>
        <h2 className="text-base font-semibold">Step-by-step roadmap</h2>
        <p className="mt-1 text-sm text-foreground/75">
          A simplified “do this next” view. Each step is expandable.
        </p>
        <div className="mt-4 space-y-2">
          {roadmap.map((step) => (
            <details
              key={step.phaseId}
              className="group rounded-lg border border-black/[0.08] px-4 py-3 transition-colors hover:border-black/20"
            >
              <summary className="cursor-pointer list-none select-none">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold">{step.title}</div>
                    <div className="text-sm text-foreground/75">
                      {step.whyItMatters}
                    </div>
                  </div>
                  <span className="mt-0.5 shrink-0 rounded-full border border-black/10 px-2 py-0.5 text-xs text-foreground/70">
                    {labelForPhase(step.phaseId)}
                  </span>
                </div>
              </summary>
              <div className="mt-3 space-y-3">
                <div>
                  <div className="text-sm font-semibold">Checklist</div>
                  <ul className="mt-1 list-disc space-y-1.5 pl-5 text-sm text-foreground/80">
                    {step.checklist.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                {step.roleNotes ? (
                  <div>
                    <div className="text-sm font-semibold">Role notes</div>
                    <ul className="mt-1 list-disc space-y-1.5 pl-5 text-sm text-foreground/80">
                      {step.roleNotes.map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </Card>
    </div>
  );
}
