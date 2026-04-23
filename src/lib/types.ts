export type UserRole =
  | "first-time-voter"
  | "regular-voter"
  | "student"
  | "candidate"
  | "polling-volunteer"
  | "curious-citizen";

export type GoalId =
  | "register"
  | "understand-timeline"
  | "feel-confident"
  | "help-someone"
  | "work-the-election"
  | "run-as-candidate";

export interface UserProfile {
  role: UserRole;
  goals: GoalId[];
}

export type TimelinePhaseId =
  | "registration"
  | "nomination"
  | "campaigning"
  | "polling-day"
  | "counting-results"
  | "post-election";

export interface TimelinePhase {
  id: TimelinePhaseId;
  title: string;
  summary: string;
  details: string[];
}

export interface RoadmapStep {
  phaseId: TimelinePhaseId;
  title: string;
  whyItMatters: string;
  checklist: string[];
  roleNotes?: string[];
}

export interface RoleOption {
  id: UserRole;
  label: string;
  description: string;
}

export interface GoalOption {
  id: GoalId;
  label: string;
}

export interface MythFactCard {
  id: string;
  myth: string;
  fact: string;
  whyItMatters?: string;
}

export interface PollingDayStep {
  id: string;
  title: string;
  body: string;
  checklist?: string[];
}

export type ScenarioId =
  | "missing-registration"
  | "first-time-voting"
  | "missing-name"
  | "contesting-election"
  | "helping-someone-else";

export interface ScenarioOption {
  id: string;
  label: string;
  outcomeTitle: string;
  outcomeBody: string;
  nextSteps: string[];
}

export interface Scenario {
  id: ScenarioId;
  title: string;
  prompt: string;
  question: string;
  options: ScenarioOption[];
}
