import Link from "next/link";
import { Card } from "@/components/ui/Card";

type NextStep = {
  title: string;
  body: string;
  href: string;
};

export function JourneySummary({
  roleLabel,
  goalLabels,
  recommended,
  aiInsight,
}: {
  roleLabel: string;
  goalLabels: string[];
  recommended: NextStep[];
  aiInsight?: string;
}) {
  return (
    <Card className="border-black/[0.12] bg-black/[0.01]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wide text-foreground/60">
            Personalized for
          </div>
          <div className="text-lg font-semibold leading-tight">
            {roleLabel}
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {goalLabels.length > 0 ? (
              goalLabels.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center rounded-full border border-black/10 bg-background px-2.5 py-1 text-xs font-medium text-foreground/80"
                >
                  {label}
                </span>
              ))
            ) : (
              <span className="text-sm text-foreground/70">
                No goals selected.
              </span>
            )}
          </div>
        </div>
        <Link
          href="/onboarding"
          className="text-sm font-semibold text-foreground/80 hover:text-foreground focus:outline-none focus-visible:underline"
        >
          Edit role/goals
        </Link>
      </div>

      {aiInsight && (
        <div className="mt-6 rounded-lg bg-black/[0.03] p-4 text-sm italic leading-relaxed text-foreground/80">
          <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-foreground/40 not-italic">
            Gemini Civic Insight
          </span>
          &ldquo;{aiInsight}&rdquo;
        </div>
      )}

      <div className="mt-6">
        <div className="text-sm font-semibold">Recommended next steps</div>
        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          {recommended.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group rounded-lg border border-black/[0.08] bg-background px-3 py-2.5 shadow-xs transition-all hover:border-black/20 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-sm font-semibold leading-5">
                  {s.title}
                </div>
                <span className="shrink-0 text-sm text-foreground/50 group-hover:text-foreground/70">
                  →
                </span>
              </div>
              <div className="mt-0.5 text-sm leading-5 text-foreground/70">
                {s.body}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Card>
  );
}
