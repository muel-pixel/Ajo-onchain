# EsusuChain

> Group savings, made trustless. The pot rotates. The contract never sleeps.

A high-fidelity Next.js demo of an on-chain rotating savings app (ajo / esusu / chama) — built for a Mobile Computing school project. Trust-minimised group savings where a smart contract holds the pot instead of an organiser.

## What's inside

13 fully wired screens with electric blue editorial design, framer-motion–quality CSS animations, mobile-responsive, mock data only (no backend, no wallet required for the demo).

- **Splash** — rotating-orbit animation with the central pot
- **Onboarding** — 4-chapter narrative (problem → mechanic → safety net → ready)
- **Connect** — passkey-first wallet onboarding
- **Dashboard** — empty state with invite hook
- **Create circle** — interactive form with live pot summary
- **Invite** — member status, drag-to-reorder, copy invite link
- **Active circle** — turn strip, countdown card, contribution status
- **Contribute** — transaction preview + passkey signing simulation
- **Default · recipient view** — the value-prop moment (pot stays whole)
- **Default · slashed view** — the defaulter's timeline
- **Payout** — animated receipt with on-chain proof
- **History** — reputation score + past circles
- **Profile** — settings and account

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you'll be redirected to `/splash`. After 3.8s you advance to onboarding, or tap anywhere to skip.

## Build & test production

```bash
npm run build
npm start
```

## Deploy to Vercel (for your presentation slides)

The fastest path:

1. Push this folder to a GitHub repo
2. Go to vercel.com → "Add New Project" → import the repo
3. Vercel auto-detects Next.js. Just click "Deploy"
4. You get a live URL like `esusuchain.vercel.app` in ~60 seconds

Or via CLI: `npx vercel` from this folder.

## Demo flow for your presentation

Walk through it in this order — it's the natural user story:

1. **Splash** (`/splash`) — auto-advances. Show off the rotating orbit.
2. **Onboarding** (`/onboarding`) — tap through 4 chapters. The progress bar fills as you read.
3. **Connect** (`/connect`) — tap "Continue with Passkey" → simulated loading → dashboard.
4. **Dashboard** (`/dashboard`) — show the empty state and the invite notification.
5. **Create circle** (`/create`) — type in the form, the pot summary updates live.
6. **Invite** (`/invite`) — copy the link (works for real), then click "Skip ahead to active".
7. **Active circle** (`/circle`) — *this is the home screen.* Show the turn strip and countdown.
8. **The "what if" moment** — click the dotted link "What if Tobi doesn't pay?" to branch to:
9. **Default · recipient view** (`/default-recipient`) — explain how collateral covers the gap.
10. Then click "See Tobi's view" → **Default · slashed view** (`/default-slashed`) — show the timeline and recoverable path.
11. Back to active → tap "Pay $150" → **Contribute** (`/contribute`) → tap passkey → simulated tx → 
12. **Payout** (`/payout`) — the receipt animates in with the check icon pop.
13. **History** (`/history`) — show reputation score and past circles.

**Pro tip:** open Chrome DevTools mobile emulation (iPhone 14 Pro) to demo on your laptop. The app is mobile-first — it shows a phone frame on desktop and goes full-bleed on real mobile.

## Tech

- **Next.js 14** (App Router, all static-rendered)
- **TypeScript**
- **Tailwind CSS** with custom electric-blue palette
- **lucide-react** icons
- **framer-motion** (loaded, currently using CSS animations for performance)
- **Geist** + **Instrument Serif** + **Geist Mono** fonts

## File map

```
app/
├── layout.tsx              # Root layout, font setup
├── page.tsx                # Redirects to /splash
├── globals.css             # Base styles + animations
├── splash/page.tsx         # Rotating orbit
├── onboarding/page.tsx     # 4-chapter flow
├── connect/page.tsx        # Wallet connection
├── dashboard/page.tsx      # Home (empty state)
├── create/page.tsx         # Create circle form
├── invite/page.tsx         # Member invite & ordering
├── circle/page.tsx         # Active circle home
├── contribute/page.tsx     # Sign transaction
├── default-recipient/page.tsx  # Default · pot still whole
├── default-slashed/page.tsx    # Default · Tobi's view
├── payout/page.tsx         # Receipt
├── history/page.tsx        # Reputation + circles
└── profile/page.tsx        # Account settings

components/
├── PhoneShell.tsx          # Phone frame wrapper
├── TopBar.tsx              # Back button + title
├── TabBar.tsx              # Bottom navigation
└── UI.tsx                  # Button, Pill, Avatar primitives

lib/
└── mock-data.ts            # All demo data
```

## Design language

- **Electric Blue (#0047ff)** marks one thing: liveness. Current member, active step, action you should take. Never decorative.
- **Instrument Serif italics** for emotional beats (circle names, headlines, big numbers)
- **Geist** for utility text
- **Geist Mono** for chain data (addresses, tx hashes, amounts in financial contexts)
- **Five member status pills**, each with one meaning: paid, due, pending, slashed, staked/joined/invited
- **Tone in failure**: the defaulter's screen never uses red, never shames. It explains, shows the timeline, and offers a recoverable path.

Built as a school project. Not affiliated with any real ajo/esusu/chama protocol.
