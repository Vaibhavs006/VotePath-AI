import { Card } from "@/components/ui/Card";
import type { TimelinePhase } from "@/lib/types";

export function Timeline({ phases }: { phases: TimelinePhase[] }) {
  return (
    <div id="timeline" className="scroll-mt-24">
      <Card>
        <h2 className="text-base font-semibold">Interactive timeline</h2>
        <p className="mt-1 text-sm text-foreground/75">
          The full flow, in order. Expand any phase for the key ideas.
        </p>
        <div className="mt-4 space-y-2">
          {phases.map((phase, idx) => (
            <details
              key={phase.id}
              className="group rounded-lg border border-black/[0.08] px-4 py-3 transition-colors hover:border-black/20"
            >
              <summary className="cursor-pointer list-none select-none">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-black/10 text-xs font-semibold">
                    {idx + 1}
                  </span>
                  <span className="block">
                    <span className="block text-sm font-semibold">
                      {phase.title}
                    </span>
                    <span className="mt-0.5 block text-sm text-foreground/75">
                      {phase.summary}
                    </span>
                  </span>
                </div>
              </summary>
              <ul className="mt-3 list-disc space-y-1.5 pl-11 text-sm text-foreground/80">
                {phase.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </Card>
    </div>
  );
}
