# Capital OS

A programmable financial operating system powered by AI agents.

> Built for a hackathon in 24 hours. Connect your financial data once, then create and run AI agents that monitor, analyse and automate everyday money workflows.

---

## What It Is

Instead of building yet another debt tracker or subscription tracker, Capital OS is the **foundation layer** that lets many different finance agents exist on top of your connected data.

- **Connect everything once** — banks, email, invoices, cards, loans, BNPL, subscriptions
- **Deploy ready-made agents** — Payday Monitor, Debt Optimizer, Subscription Guardian
- **Build custom agents** with natural language prompts
- **Run agents in the background** — on schedules or event triggers

---

## Product

### Landing Page
- **WebGL fluid surface** — custom GLSL shaders on an icosahedron mesh (React Three Fiber)
- **Kinetic typography manifesto** — scroll-driven character shuffle reveal
- **3-column expanding agent accordion** — hover to reveal agent details
- **Architecture visualization** — 6-layer platform explanation with animated orbital
- **Interactive agent builder** — type a prompt, see it deploy

### Auth & Onboarding
- Login / Register with validation
- 4-step onboarding: Welcome → Bank Linking → Email (optional) → Review
- 8 UK banks for Open Banking connection simulation

### Dashboard Portal (post-login)
- **Overview** — balance, active agents, alerts, quick actions
- **My Agents** — grid view with pause/activate toggles, filter tabs
- **Agent Builder** — natural language prompt → scheduled agent
- **AI Assistant** — conversational chat about your financial data
- **Activity** — color-coded feed of agent outputs
- **Settings** — profile, connected banks, email, security

---

## Stack

| Layer | Tech |
|---|---|
| Framework | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS 3.4 + inline styles |
| Components | shadcn/ui (40+ pre-installed) |
| Animation | GSAP + ScrollTrigger |
| 3D / WebGL | React Three Fiber + custom GLSL shaders |
| Smooth Scroll | Lenis |
| Routing | React Router v7 |
| Icons | Lucide React |

---

## Quick Start

```bash
cd /mnt/agents/output/app
npm install
npm run build
```

The `dist/` folder contains the production build.

---

## Screenshots

*See the deployed demo at the live URL below.*

---

## Live Demo

[https://7z2bwt7xekv3k.kimi.show](https://7z2bwt7xekv3k.kimi.show)

---

## Demo Flow

1. Visit the landing page and explore all sections
2. Click "Sign in to Activate" on any agent → redirects to auth
3. Register a new account (name/email/password)
4. Onboarding: connect a bank (simulated 2s), optionally connect email
5. Enter the dashboard portal — Overview, My Agents, Agent Builder, AI Chat
6. Build a custom agent: type a prompt, pick schedule, deploy
7. Ask the AI Assistant about your finances

---

*Built in 24 hours for a hackathon.*
