# Mi Pet System

A standalone, embeddable virtual Tamagotchi-style pet mascot module for the Mi To Do List app. The pet reacts to task completions, turn restarts, idling, and feeding — with two visual modes (Kawaii and Clean).

## Run & Operate

- `pnpm --filter @workspace/pet-system run dev` — run the pet system demo (port assigned by workflow)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite
- State: Zustand (subscribeWithSelector)
- Animations: Framer Motion
- Styling: Tailwind CSS
- Persistence: localStorage with 2s debounce
- No backend — fully client-side

## Where things live

- `artifacts/pet-system/src/pet-system/` — the isolated pet module (copy-ready)
  - `types/petTypes.ts` — all types and constants
  - `store/petStore.ts` — Zustand store (single source of truth)
  - `engine/petEngine.ts` — single global tick timer (10s interval)
  - `adapters/petAdapter.ts` — ONLY external entry point for triggering pet reactions
  - `persistence/petPersistence.ts` — localStorage save/load with debounce + Supabase placeholders
  - `hooks/` — usePetEngine (lifecycle) + usePetState (granular selectors)
  - `themes/petThemes.ts` — Kawaii and Clean theme tokens
  - `animations/petAnimations.ts` — Framer Motion variant definitions
  - `components/` — PetWidget, PetAvatar, PetBubble, PetMood, PetLevelBadge, PetSleepOverlay, PetActions, PetSparkle
  - `demo/PetDemo.tsx` — full interactive demo with all adapter calls shown
  - `index.ts` — public module export

## Architecture decisions

- **Adapter pattern**: `petAdapter.ts` is the ONLY door into the store from outside. No component touches the store directly for external events.
- **Single tick timer**: One `setInterval` at 10s lives in `engine/petEngine.ts`. No other timers anywhere. Starts on mount, stops on unmount/minimize.
- **Zustand selectors**: All components use granular selectors (`usePetStore(s => s.mood)`) to avoid unnecessary re-renders.
- **Debounced persistence**: localStorage writes are debounced 2s. `saveRemote()` / `syncRemote()` are stubs for future Supabase sync.
- **Lazy-safe**: No side effects at module load time. Engine only starts when `PetWidget` mounts.

## Integration (future Mi To Do List)

```ts
import { petAdapter } from "./pet-system";

// When a task is completed:
petAdapter.onTaskCompleted();

// When a turn restarts:
petAdapter.onTurnRestart();

// When theme changes:
petAdapter.onThemeChanged("kawaii" | "clean");
```

## User preferences

- Module must remain fully isolated — no direct store access from outside
- No backend, no Supabase (yet) — localStorage only
- Kawaii Pride visual identity with Clean/Minimal alternate theme

## Gotchas

- The tick engine only runs when PetWidget is mounted and not minimized
- All timers are cleaned up on unmount — no orphan intervals
- Do not import from store directly in external code — always go through `petAdapter`
