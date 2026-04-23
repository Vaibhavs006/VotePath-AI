import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { AlreadyStartedLink } from "@/components/features/AlreadyStartedLink";
import { EducationNote } from "@/components/ui/EducationNote";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-12">
      <div className="space-y-8">
        <div className="space-y-4">
          <h1 className="text-pretty text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Learn how elections work—step by step.
          </h1>
          <p className="text-pretty text-base leading-7 text-foreground/80 sm:text-lg">
            VotePath AI builds a personalized election roadmap based on your role,
            with timelines, polling-day walkthroughs, scenarios, and myth vs fact
            cards.
          </p>
          <EducationNote className="text-sm text-foreground/70" />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink href="/onboarding">Start your journey</ButtonLink>
          <AlreadyStartedLink className="text-sm font-medium text-foreground/80 hover:text-foreground focus:outline-none focus-visible:underline" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <h2 className="text-base font-semibold">Role-based onboarding</h2>
            <p className="mt-1 text-sm leading-6 text-foreground/75">
              Tell us who you are, and what you want to understand.
            </p>
          </Card>
          <Card>
            <h2 className="text-base font-semibold">Interactive learning</h2>
            <p className="mt-1 text-sm leading-6 text-foreground/75">
              Expand each step, run a polling-day simulation, and explore “what
              happens if…” scenarios.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
