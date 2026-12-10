# Pocket Frontend

Web client for Pocket, a personal task and time-tracking app. Built with React, TypeScript, React Router, and Tailwind CSS.

## Features

- Registration with email verification
- Login and protected routes
- One unified Pocket workspace with a block-type filter:
  - Tasks with time tracking, targets and notes
  - Books with reading progress
  - Finance entries by balance, income and outcome
  - Statistics with weekly, monthly and yearly views and charts

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS v4
- Recharts (statistics charts)
- dnd-kit (task card ordering)

## Project Structure

```
frontend/
├── src/
│   ├── api/           # Request client and API functions
│   ├── assets/        # Images and static files
│   ├── components/    # Reusable UI (Card, TabPicker, DatePicker, forms)
│   ├── features/      # Feature modules
│   │   ├── auth/
│   │   ├── books/
│   │   ├── finance/
│   │   ├── layout/    # Shared page layout
│   │   ├── sidebar/
│   │   ├── statistics/
│   │   └── tasks/
│   ├── pages/         # Route pages (Login, Register, Verify, Pocket)
│   ├── types/         # Shared TypeScript types
│   ├── utils/         # Helpers
│   └── main.tsx
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 20+
- The backend running on `http://localhost:8000`

### Installation

```bash
cd frontend
npm install
```

### Running

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

### Building

```bash
npm run build
npm run preview
```

## Routes

| Path | Page | Access |
|---|---|---|
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/verify-email` | Email verification result | Public |
| `/pocket` | Unified workspace (defaults to tasks) | Authenticated |
| `/pocket?type=tasks` | Tasks section | Authenticated |
| `/pocket?type=books` | Books section | Authenticated |
| `/pocket?type=finance` | Finance section | Authenticated |
| `/pocket?type=statistics` | Statistics section | Authenticated |
| `/library` | Redirects to `/pocket?type=books` | Public redirect |
| `/bank`, `/finance` | Redirect to `/pocket?type=finance` | Public redirect |
| `/statistics` | Redirects to `/pocket?type=statistics` | Public redirect |

The selected block type is stored in the `type` query parameter, so a section can be linked to or reloaded directly.

## Authentication

After login, the backend returns a JWT. It is stored on the client and sent with each authenticated request. Logging out removes the token and redirects to `/login`.
