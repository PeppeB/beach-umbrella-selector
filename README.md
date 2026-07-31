# Umbrella Booker
 
A small React exercise app that simulates booking beach umbrellas, built while learning `useState` and component-to-component communication (props, lifting state up).
 
## What it does
 
The app displays a grid of 12 beach umbrellas. Each umbrella can be in one of three states:
 
- **Free** (green) — available, can be clicked to select it
- **Selected** (yellow) — chosen by the user, not yet confirmed
- **Booked** (red) — confirmed booking, can no longer be clicked or changed
## Features
 
- **Click to select/deselect**: clicking a free umbrella marks it as selected; clicking a selected umbrella again returns it to free.
- **Selection limit**: a user can select up to 3 umbrellas at once. Once the limit is reached, free umbrellas become unclickable, while already-selected umbrellas remain clickable so they can still be deselected. A warning message appears when the limit is reached.
- **Confirm booking**: turns all currently selected umbrellas into booked. Booked umbrellas are final and cannot be changed afterwards.
- **Reset**: returns every umbrella to the free state, regardless of its current status.
- **Live counters and pricing**: the app shows, in real time, how many umbrellas are selected, how many are booked, and the total price to pay (at €15 per umbrella) for each group and combined.
## Tech / concepts practiced
 
- `useState` with a lazy initializer function (`useState(() => {...})`) to build the initial array only once
- Lifting state up: the umbrella list lives in the parent (`UmbrellaBooker`), while `Umbrella` is a fully presentational component driven only by props
- Deriving values from state (`.filter()` + `.length`) instead of duplicating them in separate state variables
- Immutable state updates using `.map()` and the spread operator, avoiding direct mutation of state objects
## Project structure
 
- `UmbrellaBooker.jsx` — parent component, owns the umbrellas state and all the logic (click handling, booking confirmation, reset, derived counters/totals)
- `Umbrella.jsx` — presentational child component, renders a single umbrella based on the props it receives
## Built with
 
React + Vite
 
---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
