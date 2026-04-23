import Link from "next/link";
import { EducationNote } from "@/components/ui/EducationNote";

export function JourneyHeader({ roleLabel }: { roleLabel: string }) {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Your election journey
      </h1>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-foreground/70">
          Current role: <span className="font-medium">{roleLabel}</span>
        </p>
        <Link
          href="/onboarding"
          className="text-sm font-semibold text-foreground/80 hover:text-foreground focus:outline-none focus-visible:underline"
        >
          Change
        </Link>
      </div>
      <p className="text-sm leading-6 text-foreground/80">
        A role-based roadmap with expandable steps. Content is neutral and
        educational.
      </p>
      <EducationNote className="text-sm text-foreground/70" />
    </div>
  );
}
