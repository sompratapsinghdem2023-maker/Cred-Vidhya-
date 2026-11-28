# Cred-Vidhya

A pre-launch website for Cred-Vidhya, an emerging income-linked financial infrastructure concept for India’s workforce. The interactive examples use synthetic information. This site does not provide loans, verify identity, process payments, or collect personal information.

## Preview locally

You need Node.js 20 or later and pnpm installed. In a terminal, open the project folder and run:

```sh
pnpm install
pnpm dev
```

Open the local address printed in the terminal (usually http://localhost:3000). Stop the server with Ctrl+C.

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm build
```

The site uses Next.js App Router, TypeScript, Tailwind CSS, Motion for React and Lucide icons. Recharts is available for future financial charts; none are needed for the current concept. Content and interactive components live in `components/experience.tsx`, and styling lives in `app/globals.css`.

The partnership email is an explicitly labelled placeholder and must be replaced with a verified address before public launch. No enquiry is stored by the site; the link opens the visitor’s email application.
