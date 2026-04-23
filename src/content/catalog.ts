import type {
  GoalOption,
  MythFactCard,
  PollingDayStep,
  RoleOption,
  Scenario,
  TimelinePhase,
} from "@/lib/types";

export const roleOptions: RoleOption[] = [
  {
    id: "first-time-voter",
    label: "First-time voter",
    description: "I’m voting for the first time and want the basics.",
  },
  {
    id: "regular-voter",
    label: "Regular voter",
    description: "I vote sometimes/often, but want a clear refresher.",
  },
  {
    id: "student",
    label: "Student learning",
    description: "I’m learning how elections work for class or curiosity.",
  },
  {
    id: "candidate",
    label: "Candidate / aspiring candidate",
    description: "I want to understand the candidate journey and timeline.",
  },
  {
    id: "polling-volunteer",
    label: "Polling volunteer / election worker",
    description: "I’m helping run polling day and want a process overview.",
  },
  {
    id: "curious-citizen",
    label: "Curious citizen",
    description: "I want a neutral, step-by-step explanation.",
  },
];

export const goalOptions: GoalOption[] = [
  { id: "register", label: "How to register (and deadlines)" },
  { id: "understand-timeline", label: "The full election timeline" },
  { id: "feel-confident", label: "Feel confident on polling day" },
  { id: "help-someone", label: "Help someone else vote" },
  { id: "work-the-election", label: "Understand poll worker responsibilities" },
  { id: "run-as-candidate", label: "Understand how to run as a candidate" },
];

export const timelinePhases: TimelinePhase[] = [
  {
    id: "registration",
    title: "Registration",
    summary: "Make sure you’re eligible and correctly registered before the deadline.",
    details: [
      "Check eligibility rules in your area.",
      "Register or update your details (address/name) if needed.",
      "Note key deadlines and what identification/documents are required.",
      "Confirm your registration status after submitting.",
    ],
  },
  {
    id: "nomination",
    title: "Nomination",
    summary: "Candidates become official by meeting requirements and filing paperwork.",
    details: [
      "Understand what offices are being contested.",
      "Review candidate eligibility and nomination requirements.",
      "Submit nomination forms before the deadline.",
      "Learn campaign rules that apply once nominated.",
    ],
  },
  {
    id: "campaigning",
    title: "Campaigning",
    summary: "Public information, debates, outreach, and rules about conduct/spending.",
    details: [
      "Learn how voters get information: platforms, debates, official notices.",
      "Understand rules on advertising, spending, and conduct (varies by place).",
      "Know what to expect: rallies, canvassing, media, and fact-checking.",
    ],
  },
  {
    id: "polling-day",
    title: "Polling day",
    summary: "The vote itself: check-in, ballot, privacy, and casting your vote.",
    details: [
      "Find your polling place and hours.",
      "Bring any required ID/documents.",
      "Check-in, receive your ballot, and vote privately.",
      "Cast your ballot and keep any receipt/stub if provided.",
    ],
  },
  {
    id: "counting-results",
    title: "Counting & results",
    summary: "Votes are counted, results are reported, and disputes have processes.",
    details: [
      "Understand who counts votes and what oversight exists.",
      "Learn why results can take time (different vote types, verification).",
      "Follow official announcements and how final results are certified.",
    ],
  },
  {
    id: "post-election",
    title: "Post-election follow-up",
    summary: "Certification, accountability, and what happens after results are final.",
    details: [
      "Results are certified and officials take office.",
      "Campaign finance and compliance reporting may continue.",
      "Citizens can stay engaged through official channels and civic processes.",
    ],
  },
];

export const pollingDaySteps: PollingDayStep[] = [
  {
    id: "before-you-go",
    title: "Before you go",
    body: "Confirm where and when you vote, and what you need to bring.",
    checklist: [
      "Check polling location and hours.",
      "Bring required ID/documents (if your area requires it).",
      "Plan your route and a time window.",
    ],
  },
  {
    id: "arrival",
    title: "Arrive at the polling place",
    body: "Look for signage or staff who can direct you to the correct line or desk.",
  },
  {
    id: "check-in",
    title: "Check-in",
    body: "You may be asked to confirm your details. If there’s an issue, ask what official options exist (e.g., correction steps or provisional ballot procedures).",
  },
  {
    id: "ballot",
    title: "Receive your ballot",
    body: "You’ll get the correct ballot type for your area. Ask for clarification on instructions if needed.",
  },
  {
    id: "mark",
    title: "Mark your choices",
    body: "Vote privately. Follow the instructions carefully (how many selections, how to mark).",
  },
  {
    id: "cast",
    title: "Cast your ballot",
    body: "Submit your ballot using the official method (box, scanner, envelope). Confirm you completed all required steps.",
  },
  {
    id: "after",
    title: "After voting",
    body: "You’re done. If you faced an issue, write down what happened and the steps you were offered, in case you need to follow up with election authorities.",
  },
];

export const scenarios: Scenario[] = [
  {
    id: "missing-registration",
    title: "I missed registration",
    prompt: "You want to vote, but you think you missed the registration deadline.",
    question: "Are you still before the registration deadline in your area?",
    options: [
      {
        id: "before-deadline",
        label: "Yes, I’m before the deadline",
        outcomeTitle: "Register now (and confirm)",
        outcomeBody:
          "If you’re still before the deadline, register or update your details as soon as possible.",
        nextSteps: [
          "Find the official registration site or office.",
          "Submit required documents.",
          "Confirm your status after processing.",
        ],
      },
      {
        id: "after-deadline",
        label: "No, the deadline passed",
        outcomeTitle: "Check official options (don’t assume)",
        outcomeBody:
          "Some places have late registration options or special procedures; others don’t. Only official guidance can confirm.",
        nextSteps: [
          "Check the election authority’s website/helpline.",
          "Ask what options exist for your exact situation.",
          "Make a plan for the next election timeline.",
        ],
      },
    ],
  },
  {
    id: "first-time-voting",
    title: "It’s my first time voting",
    prompt: "You’re registered, but unsure what to expect on polling day.",
    question: "Do you know your polling location and voting hours?",
    options: [
      {
        id: "know-location",
        label: "Yes",
        outcomeTitle: "Do a quick checklist",
        outcomeBody:
          "Great—use a simple checklist so polling day feels predictable.",
        nextSteps: [
          "Bring required ID/documents (if applicable).",
          "Read ballot instructions carefully.",
          "Ask staff if you’re unsure about procedure (not who to vote for).",
        ],
      },
      {
        id: "dont-know-location",
        label: "Not yet",
        outcomeTitle: "Look it up from official sources",
        outcomeBody:
          "Polling locations and hours should come from official election sources.",
        nextSteps: [
          "Use the official polling-place lookup.",
          "Save the address and plan your route.",
          "If you can’t find it, contact the election office.",
        ],
      },
    ],
  },
  {
    id: "missing-name",
    title: "My name is missing / incorrect",
    prompt: "At check-in, your name can’t be found or details look wrong.",
    question: "Which is closer to your situation?",
    options: [
      {
        id: "minor-mismatch",
        label: "Spelling/address mismatch",
        outcomeTitle: "Ask how to correct the record",
        outcomeBody:
          "Small mismatches sometimes have a correction process. Ask the poll staff what official steps exist.",
        nextSteps: [
          "Ask for the exact issue (spelling, address, ID mismatch).",
          "Follow the official correction or verification steps offered.",
          "Write down what happened for follow-up if needed.",
        ],
      },
      {
        id: "not-listed",
        label: "Not listed at all",
        outcomeTitle: "Request official escalation options",
        outcomeBody:
          "If you’re not listed, there may be official procedures (e.g., wrong precinct or provisional ballot rules).",
        nextSteps: [
          "Confirm you’re at the correct polling place.",
          "Ask what official options exist in your jurisdiction.",
          "Contact the election office if staff instruct you to.",
        ],
      },
    ],
  },
  {
    id: "contesting-election",
    title: "I want to contest an election",
    prompt: "You believe there was an issue and want to understand what happens next.",
    question: "What’s your role in the dispute?",
    options: [
      {
        id: "voter",
        label: "Voter",
        outcomeTitle: "Use official complaint channels",
        outcomeBody:
          "Most places have formal complaint processes with timelines and evidence requirements.",
        nextSteps: [
          "Document what happened (dates, locations, names if available).",
          "Submit a complaint through official channels.",
          "Follow up within the stated timeline.",
        ],
      },
      {
        id: "candidate",
        label: "Candidate / campaign",
        outcomeTitle: "Follow the legal process carefully",
        outcomeBody:
          "Contesting results is typically a formal legal or administrative process with strict deadlines.",
        nextSteps: [
          "Review official contest rules and deadlines.",
          "Collect evidence and maintain chain-of-custody if relevant.",
          "Seek qualified legal advice for your jurisdiction.",
        ],
      },
    ],
  },
  {
    id: "helping-someone-else",
    title: "I’m helping someone else vote",
    prompt: "You want to support a voter (family, friend, neighbor) on polling day.",
    question: "What kind of help do they need?",
    options: [
      {
        id: "accessibility",
        label: "Accessibility / assistance",
        outcomeTitle: "Ask for official assistance options",
        outcomeBody:
          "Many places provide accessibility support. The exact rules vary, so rely on official guidance.",
        nextSteps: [
          "Check accessibility information on the election authority site.",
          "Ask poll staff what accommodations are available.",
          "Respect voter privacy and follow the official rules.",
        ],
      },
      {
        id: "logistics",
        label: "Logistics (rides, reminders)",
        outcomeTitle: "Help with planning (not persuasion)",
        outcomeBody:
          "You can help with the practical steps: location, hours, documents, transport.",
        nextSteps: [
          "Confirm their polling place and hours.",
          "Help them gather required documents.",
          "Plan timing to avoid long lines when possible.",
        ],
      },
    ],
  },
];

export const myths: MythFactCard[] = [
  {
    id: "myth-1",
    myth: "My vote doesn’t matter.",
    fact: "Close races can be decided by small margins, and every valid ballot is counted within the official process.",
    whyItMatters: "Participation affects outcomes and strengthens legitimacy.",
  },
  {
    id: "myth-2",
    myth: "If I make a mistake on my ballot, I’m stuck.",
    fact: "Many places have an official process to correct a spoiled ballot—ask poll staff what options exist.",
  },
  {
    id: "myth-3",
    myth: "Campaigning rules are the same everywhere.",
    fact: "Rules vary by jurisdiction (timelines, spending, conduct). Official guidance is the source of truth.",
  },
  {
    id: "myth-4",
    myth: "Election results should be instant.",
    fact: "Counting and verification can take time, especially with multiple vote types and audits.",
  },
  {
    id: "myth-5",
    myth: "Poll workers can tell me who to vote for.",
    fact: "Poll workers can explain procedure and accessibility options—but not influence your choices.",
  },
];
