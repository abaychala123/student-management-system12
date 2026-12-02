# CampusMate AI — React + Supabase MVP

A student-support web app based on the CampusMate AI startup proposal.

## Included
- React + TypeScript + Vite
- Supabase email/password authentication
- Student profile stored in Supabase
- Study task planner (create, complete, delete; persisted in Supabase)
- Career interest check-in with starter recommendations
- GPA calculator (4.0 scale)
- Opportunity board UI with sample prototype content
- AI advisor chat UI (prototype responses; no external AI call yet)
- Responsive student dashboard

## Requirements
- Node.js 20 or newer recommended
- A Supabase project

## Run locally (Windows)
1. Install Node.js LTS from https://nodejs.org/
2. Extract this project folder.
3. Open the folder in VS Code.
4. Open Terminal → New Terminal.
5. Install dependencies:
   ```bash
   npm install
   ```
6. Set up Supabase using `supabase/schema.sql` and `supabase/README.md`.
7. Copy `.env.example` to `.env` and fill in your Supabase URL and anon key.
8. Start:
   ```bash
   npm run dev
   ```
9. Open the local address printed in the terminal (usually `http://localhost:5173`).

## Build for hosting
```bash
npm run build
```
The production site is created in the `dist` folder.

## Important status
This is a functional starter MVP, not a fully production-ready startup platform. The authentication, profile and task planner connect to Supabase when configured. The career quiz and GPA calculator work in the browser. Opportunities currently use prototype sample cards; AI responses are placeholders until a secure Supabase Edge Function and AI provider are connected.

## Suggested next steps
1. Connect GPA course saving to `gpa_courses`.
2. Connect opportunity listings to `opportunities`.
3. Save assessment results to `assessment_results`.
4. Implement AI advisor through a Supabase Edge Function.
5. Add verified opportunity management for an admin.
6. Test with a small student group and collect feedback.
