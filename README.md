# VotePath AI 🗳️

**A personalized, role-based election journey assistant for every citizen.**

![VotePath AI in 20 seconds](docs/demo.webp)

[Download the video with sound](https://github.com/Vaibhavs006/VotePath-AI/raw/main/docs/demo.mp4)

---

## 💡 The Pitch
VotePath AI transforms the complex, often overwhelming election process into a clear, personalized roadmap. Whether you're a first-time voter, a student, or an aspiring candidate, VotePath AI provides the exact steps, walkthroughs, and clarifications you need to participate with confidence.

## ⚠️ The Problem
Elections are the cornerstone of democracy, yet the process is fragmented. Voters are often confused by registration deadlines, candidates struggle with nomination timelines, and misinformation creates unnecessary barriers to participation. Existing resources are frequently dense, non-interactive, and difficult to navigate on the go.

## ✅ The Solution
VotePath AI centralizes the election lifecycle into a cohesive digital experience. By selecting a role and defining goals, users receive a tailored journey that demystifies every phase—from registration to post-election certification—using interactive simulators and branching logic for real-world scenarios.

## 🚀 Key Features
- **Personalized Onboarding**: Tailors the entire experience based on your role (Voter, Student, Candidate, Poll Worker) and specific civic goals.
- **Interactive Journey Timeline**: A full election lifecycle overview with expandable deep-dives into Registration, Nomination, Campaigning, and Results.
- **Step-by-Step Roadmap**: A dynamic "Do This Next" checklist that evolves as you progress through the election cycle.
- **Polling Day Simulator**: A interactive, click-through walkthrough of the physical voting process to build day-of confidence.
- **Branching Scenario Helper**: A "What happens if..." tool that uses logical branching to resolve common issues like missing registration or name mismatches.
- **Myth vs. Fact Cards**: Quick, neutral clarifications to debunk common election misinformation and strengthen civic literacy.
- **Mobile-First Glassmorphism UI**: A high-polish, responsive interface with sticky navigation designed for use at the polling station or on the move.

## 🛠️ Tech Stack
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Typography**: [Geist Sans & Mono](https://vercel.com/font)
- **Deployment**: Optimized for Vercel

## 📂 Project Structure
```text
web/src/
├── app/               # Next.js Routes (Journey, Polling Day, Scenarios, Myths)
├── components/        # Reusable UI components (Cards, Nav, Education notes)
├── content/           # Centralized election procedure & catalog data
├── lib/               # Core logic (AI Roadmap generator, Profile parsing, Types)
└── public/            # Optimized static assets
```

## 🏃 How to Run Locally
1. **Clone the repo**:
   ```bash
   git clone https://github.com/Vaibhavs006/VotePath-AI.git
   cd VotePath-AI/web
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
4. **Open your browser**: [http://localhost:3000](http://localhost:3000)

## 📖 Demo Flow
1. **Onboarding**: Select "First-time voter" and the goal "Feel confident on polling day."
2. **Journey**: Explore your personalized timeline and expand the "Registration" phase.
3. **Walkthrough**: Navigate to "Polling Day" to run the click-through voting simulation.
4. **Scenarios**: Use the "What happens if..." helper to see the path for a "Missing Name" at the poll.
5. **Myths**: Flip through the Myth vs. Fact cards to clarify common misconceptions.

## 📸 Screenshots
*(Add your high-res screenshots here during submission)*
- `[Mobile View - Sticky Header]`
- `[Personalized Roadmap View]`
- `[Scenario Helper Logic]`
- `[Polling Day Simulator]`

## 🔮 Future Improvements
- **Localized API Integration**: Connect with official state/council APIs for real-time localized deadlines and polling place lookups.
- **LLM-Powered Procedure Clarification**: Use RAG (Retrieval-Augmented Generation) on official election handbooks for instant Q&A.
- **Multilingual Support**: Expand reach with automated translation for diverse voting communities.
- **Offline Mode**: PWA support for accessing your roadmap in areas with poor connectivity.

---
*Created for the Hackathon. Neutral, educational content only. Not official election guidance.*
