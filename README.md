# Space Cargo Manager — React + Zustand Workshop

A teaching demo for intermediate React developers. The scenario: you're the IT officer on Space Station Alpha and need to build a control panel to monitor vital resources (Oxygen, Fuel, Food) using Zustand for state management.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

---

## What you'll learn

- Managing complex state (arrays of objects) with Zustand
- Separating business logic (Store) from UI (Components)
- **Optimistic Updates**: the UI updates immediately, then syncs with the server
- Avoiding prop drilling with a global store

## Rules (the hard mode constraints)

- No `useState` for resource data
- No prop drilling
- `useEffect` allowed only once (in `App.jsx`, for initial data loading)

---

## How to use this repo

The lesson is structured step-by-step. Each chapter in `LESSON.md` corresponds to a Git commit.

```bash
git clone <repo-url>
cd react-zustand-lesson-demo
pnpm install
pnpm dev
```

To see the code at a specific step:
```bash
git log --oneline
git checkout <commit-hash>
```

### Steps

| Step | Topic |
|------|-------|
| 1 | Mock API setup |
| 2 | Zustand store configuration |
| 3 | UI component wiring |
| 4 | Optimistic updates |
| 5 | (Bonus) Real-time sync |

---

## Tech Stack

| Library | Use |
|---------|-----|
| React + Vite | Frontend |
| Zustand | Global state management |
| PocketBase | Backend (schema in `data/pb_schema.json`) |

---

## Project context

Teaching material created by Simone Rossi for a React + Zustand workshop at IIS B. Castelli, Brescia.

**Author:** Simone Rossi
