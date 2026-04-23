import { Card } from "@/components/ui/Card";
import { BackToMyJourneyLink } from "@/components/features/BackToMyJourneyLink";
import { EducationNote } from "@/components/ui/EducationNote";
import { myths } from "@/content/catalog";

export default function MythsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-12">
      <div className="space-y-8">
        <div className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Myth vs Fact</h1>
          <p className="text-sm leading-6 text-foreground/80">
            Plain-language, neutral clarifications to common misconceptions.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <EducationNote className="text-sm text-foreground/70" />
            <BackToMyJourneyLink className="w-fit" />
          </div>
        </div>

        <div className="grid gap-4">
          {myths.map((card) => (
            <Card key={card.id}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-foreground/60">
                    Myth
                  </div>
                  <div className="mt-1 text-sm font-semibold">{card.myth}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-foreground/60">
                    Fact
                  </div>
                  <div className="mt-1 text-sm text-foreground/80">
                    {card.fact}
                  </div>
                </div>
              </div>
              {card.whyItMatters ? (
                <p className="mt-3 text-sm text-foreground/75">
                  <span className="font-semibold">Why it matters:</span>{" "}
                  {card.whyItMatters}
                </p>
              ) : null}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
