# Vaganest Inn — Escape · Relax · Nest

A luxury resort website built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- **React** 18 + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **shadcn/ui** + **Radix UI** (components)
- **React Router DOM** (routing)
- **TanStack React Query** (data fetching)
- **React Hook Form** + **Zod** (forms & validation)

## Getting Started

```sh
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── resort/     # Domain-specific components
│   └── ui/         # Reusable shadcn/ui primitives
├── data/           # Static resort data
├── hooks/          # Custom React hooks
├── lib/            # Utility functions
└── pages/          # Route-level pages
```

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start dev server on port 8080 |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest tests |
