import type { RoadmapStep, TimelinePhase, UserProfile } from "@/lib/types";
import { generateRoadmap } from "@/lib/ai/mock";

export interface JourneyPlan {
  phases: TimelinePhase[];
  roadmap: RoadmapStep[];
}

export function buildJourneyPlan(profile: UserProfile): JourneyPlan {
  return generateRoadmap(profile);
}
