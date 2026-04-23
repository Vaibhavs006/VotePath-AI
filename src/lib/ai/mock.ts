import { timelinePhases } from "@/content/catalog";
import type {
  RoadmapStep,
  TimelinePhase,
  TimelinePhaseId,
  UserProfile,
  UserRole,
} from "@/lib/types";

function roleNote(role: UserRole, phaseId: TimelinePhaseId): string[] {
  switch (role) {
    case "first-time-voter":
      return phaseId === "registration"
        ? ["Start early: deadlines can be weeks before polling day."]
        : phaseId === "polling-day"
          ? ["Bring ID (if required) and plan your time window."]
          : [];
    case "regular-voter":
      return phaseId === "registration"
        ? ["Re-check your details if you moved or changed your name."]
        : [];
    case "student":
      return phaseId === "registration"
        ? ["If you live away from home, confirm where you’re eligible to vote."]
        : phaseId === "counting-results"
          ? ["Follow results from official sources and understand margins."]
          : [];
    case "candidate":
      return phaseId === "nomination"
        ? ["Eligibility and paperwork are strict—double-check requirements."]
        : phaseId === "campaigning"
          ? ["Campaign rules (spending, conduct, timelines) vary by place."]
          : phaseId === "post-election"
            ? ["Be ready for audits, reporting, and post-election compliance."]
            : [];
    case "polling-volunteer":
      return phaseId === "polling-day"
        ? ["Your goal is a smooth, fair process—follow procedure consistently."]
        : phaseId === "registration"
          ? ["Know the official help channels for voters with questions."]
          : [];
    case "curious-citizen":
      return phaseId === "counting-results"
        ? ["Counting can take time; delays don’t automatically mean problems."]
        : [];
  }
}

function personalizeWhy(role: UserRole, phase: TimelinePhase): string {
  if (role === "candidate" && phase.id === "nomination") {
    return "Nomination is the gate that makes your candidacy official.";
  }
  if (role === "polling-volunteer" && phase.id === "polling-day") {
    return "Polling day procedures protect fairness and voter confidence.";
  }
  return phase.summary;
}

function roleChecklistAdditions(
  role: UserRole,
  phaseId: TimelinePhaseId,
): string[] {
  // Keep items neutral and procedural; rules vary by jurisdiction.
  switch (role) {
    case "first-time-voter":
      switch (phaseId) {
        case "registration":
          return [
            "Use the official election authority site to register or confirm status.",
            "Set a reminder for key deadlines (registration, ID, polling hours).",
          ];
        case "nomination":
          return [
            "Learn what nomination means (it’s about candidates, not voter registration).",
          ];
        case "campaigning":
          return [
            "Compare information sources and look for official voter guides where available.",
          ];
        case "polling-day":
          return [
            "Bring required ID/documents (if your area requires it) and know your polling place.",
            "If you’re unsure about procedure, ask poll staff for instructions (not recommendations).",
          ];
        case "counting-results":
          return [
            "Follow results from official announcements; preliminary results can change.",
          ];
        case "post-election":
          return [
            "Learn how results are certified and where official records are published.",
          ];
      }
      break;

    case "regular-voter":
      switch (phaseId) {
        case "registration":
          return [
            "If you moved or changed your name, update your voter details early.",
            "Check whether early/absentee options apply in your area (if you need them).",
          ];
        case "nomination":
          return [
            "Skim nomination timelines so you know when the candidate list becomes final.",
          ];
        case "campaigning":
          return [
            "Use a consistent checklist for evaluating information (source, evidence, date).",
          ];
        case "polling-day":
          return [
            "Verify polling hours and any local ID requirements ahead of time.",
          ];
        case "counting-results":
          return [
            "Understand what counts as official vs unofficial reporting in your area.",
          ];
        case "post-election":
          return [
            "Note any official post-election review/audit reports published by authorities.",
          ];
      }
      break;

    case "student":
      switch (phaseId) {
        case "registration":
          return [
            "Identify the authority responsible for elections in your jurisdiction.",
            "Learn key terms: eligibility, rolls, precincts, and deadlines.",
          ];
        case "nomination":
          return [
            "Map the nomination steps and deadlines as a timeline (who, what, when).",
          ];
        case "campaigning":
          return [
            "Distinguish between official notices and campaign messages.",
            "Note what rules exist for campaign conduct/spending (varies by place).",
          ];
        case "polling-day":
          return [
            "Observe the process: check-in → ballot → privacy → casting → exit.",
          ];
        case "counting-results":
          return [
            "Track how results are reported (preliminary vs certified) and why delays happen.",
          ];
        case "post-election":
          return [
            "Learn how officials take office and what accountability mechanisms exist.",
          ];
      }
      break;

    case "candidate":
      switch (phaseId) {
        case "registration":
          return [
            "Confirm candidate eligibility requirements with the election authority.",
            "Collect documentation you may need (identity/address/party forms if applicable).",
          ];
        case "nomination":
          return [
            "Confirm deadlines, required forms, and any deposit/signature rules.",
            "Keep copies/receipts for every submission.",
          ];
        case "campaigning":
          return [
            "Review rules on spending, advertising, and conduct (jurisdiction-specific).",
            "Set up a simple compliance checklist for reporting and disclosures.",
          ];
        case "polling-day":
          return [
            "Know permitted activities near polling places and respect restricted zones.",
          ];
        case "counting-results":
          return [
            "Understand observation/recount procedures and the official dispute timeline.",
          ];
        case "post-election":
          return [
            "Complete any required post-election financial/compliance filings on time.",
          ];
      }
      break;

    case "polling-volunteer":
      switch (phaseId) {
        case "registration":
          return [
            "Know where voters can confirm registration via official channels.",
            "Review accessibility accommodations and assistance rules for your site.",
          ];
        case "nomination":
          return [
            "Understand the basics of ballot finalization (how candidate lists become official).",
          ];
        case "campaigning":
          return [
            "Review rules about electioneering near polling locations (restricted zones).",
          ];
        case "polling-day":
          return [
            "Follow chain-of-custody and documentation steps exactly as trained.",
            "Use consistent, neutral language when guiding voters through procedure.",
          ];
        case "counting-results":
          return [
            "Understand sealing, transport, and handoff procedures for materials (if applicable).",
          ];
        case "post-election":
          return [
            "Complete debrief/reporting steps through official channels.",
          ];
      }
      break;

    case "curious-citizen":
      switch (phaseId) {
        case "registration":
          return [
            "Identify your official election authority and how it communicates updates.",
            "Learn the key dates: registration, polling day, counting, certification.",
          ];
        case "nomination":
          return [
            "Understand how candidates qualify and when the ballot becomes final.",
          ];
        case "campaigning":
          return [
            "Separate civic information (how voting works) from campaign messaging.",
          ];
        case "polling-day":
          return [
            "Learn the standard flow and what poll workers can/can’t help with.",
          ];
        case "counting-results":
          return [
            "Learn the difference between preliminary reporting and certified results.",
          ];
        case "post-election":
          return [
            "Look up official certification steps and where final reports are published.",
          ];
      }
      break;
  }

  return [];
}

/**
 * Generates a personalized election roadmap based on the user's role and goals.
 * 
 * @param profile - The user's profile containing their role and selected goals.
 * @returns A JourneyPlan containing timeline phases and specific roadmap steps.
 */
export function generateRoadmap(profile: UserProfile): {
  phases: TimelinePhase[];
  roadmap: RoadmapStep[];
} {
  const phases = timelinePhases;
  const roadmap: RoadmapStep[] = phases.map((phase) => {
    const baseChecklist = [
      ...phase.details.slice(0, Math.min(3, phase.details.length)),
      ...roleChecklistAdditions(profile.role, phase.id).slice(0, 2),
    ];

    const notes = roleNote(profile.role, phase.id);
    return {
      phaseId: phase.id,
      title: phase.title,
      whyItMatters: personalizeWhy(profile.role, phase),
      checklist: baseChecklist,
      roleNotes: notes.length > 0 ? notes : undefined,
    };
  });

  // Light personalization based on goals (kept intentionally minimal for MVP)
  if (profile.goals.includes("register")) {
    const step = roadmap.find((s) => s.phaseId === "registration");
    if (step) {
      step.checklist = [
        "Find registration requirements for your area.",
        "Check deadlines and acceptable ID/documents.",
        "Confirm your registration status after submitting.",
      ];
    }
  }
  if (profile.goals.includes("run-as-candidate")) {
    const nomination = roadmap.find((s) => s.phaseId === "nomination");
    if (nomination) {
      nomination.checklist = [
        "Confirm eligibility and the office you can contest.",
        "Collect required signatures/forms (if applicable).",
        "Submit nomination before the deadline and keep receipts.",
      ];
    }
  }

  return { phases, roadmap };
}
