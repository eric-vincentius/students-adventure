# Student's Adventure — Interactive MVP

A responsive React + Vite prototype for testing the core experience of Student's Adventure.

## Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Included prototype flows

- Home dashboard: player level, XP, coins, diamonds, missions and collection.
- Six adventure modes: School, Meadow, Mountain, Sea, Air, and World.
- Story modes A–E: episode selection, mission details, simulated completion and reward collection.
- Shared economy: XP and coins from missions; level progression.
- Inventory: owned pets, outfits, vehicles and accessories; equip supported items.
- World mode: simulated walking distance, country milestones, daily distance, achievement sharing.
- Achievements: progress cards for missions, distance, destinations, collection and level.
- Local persistence: progress is saved in browser `localStorage`.

## Prototype limitations

This is intentionally a front-end-only MVP using sample data. It does not include accounts, backend APIs, real GPS tracking, step counting, health platform integrations, multiplayer, payment, or server-side anti-cheat. World distance is entered manually to test the experience and progression loop.

Use **Reset demo progress** in the sidebar to restore the initial demo state.
