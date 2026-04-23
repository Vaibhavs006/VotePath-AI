import type { GoalId, UserProfile, UserRole } from "@/lib/types";

export const PROFILE_STORAGE_KEY = "votepath.profile.v1";

export function parseUserRole(value: string | undefined): UserRole | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  const all: UserRole[] = [
    "first-time-voter",
    "regular-voter",
    "student",
    "candidate",
    "polling-volunteer",
    "curious-citizen",
  ];
  return all.includes(normalized as UserRole) ? (normalized as UserRole) : null;
}

export function parseGoals(value: string | undefined): GoalId[] {
  if (!value) return [];
  const allowed: GoalId[] = [
    "register",
    "understand-timeline",
    "feel-confident",
    "help-someone",
    "work-the-election",
    "run-as-candidate",
  ];

  const parts = value
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);

  const unique = new Set<GoalId>();
  for (const part of parts) {
    if (allowed.includes(part as GoalId)) unique.add(part as GoalId);
  }
  return Array.from(unique);
}

export function toJourneyQuery(profile: UserProfile): string {
  const params = new URLSearchParams();
  params.set("role", profile.role);
  if (profile.goals.length > 0) params.set("goals", profile.goals.join(","));
  return params.toString();
}

export function saveProfileToSession(profile: UserProfile) {
  try {
    sessionStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage failures
  }
}

export function loadProfileFromSession(): UserProfile | null {
  try {
    const raw = sessionStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    const role = parseUserRole(parsed.role);
    const goals = Array.isArray(parsed.goals)
      ? (parsed.goals.filter(Boolean) as GoalId[])
      : [];
    return role ? { role, goals } : null;
  } catch {
    return null;
  }
}
