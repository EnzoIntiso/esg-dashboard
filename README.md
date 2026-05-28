## Description

A responsive Vue 3 dashboard engineered to consume RESTful APIs for visualizing sustainability and emission data, featuring full accessibility (a11y) support, automated testing, linting, and formatting.

## Tech Stack

Vue 3 + TypeScript + Tailwind CSS + Vite + Express mock server with static data

## Setup

```bash
pnpm install
pnpm dev
```

- Frontend: `http://localhost:5173`
- Mock API: `http://localhost:3001`

### Scripts

```bash
pnpm dev          # starts frontend + mock api in parallel
pnpm dev:frontend
pnpm dev:api
pnpm typecheck
pnpm lint
pnpm lint:fix
pnpm test
```

### Repo Structure

```text
apps/
  frontend/       # Vue 3 + TypeScript + Tailwind CSS + Vite
  mock-api/       # Express mock server with static CO₂ data
```
