# Cred-Vidhya

A pre-launch website for Cred-Vidhya, an emerging income-linked financial infrastructure concept for India’s workforce. The interactive examples use synthetic information. This site does not provide loans, verify identity, process payments, or collect personal information.

## Preview locally

You need Node.js 22.6 or later and pnpm installed. In a terminal, open the project folder and run:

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

## Interactive product sandbox

Open `/demo` and choose an employer or employee perspective. Both use synthetic data stored in your browser; **Reset demo** restores the initial scenario. No data is sent to a server. The guided demo on the landing page provides a five-step meeting walkthrough.

For the connected journey: download and import the sample CSV in Employer → Payroll import; submit a request in Employee → Explore credit; confirm employment in Employer → Assistance requests; then simulate a repayment in Employee → Repayments and inspect Employer → Repayment administration. Change Rahul’s employment status in the directory to see the continuity alert. Run `pnpm test` for calculation and data workflow tests.

The lender, records and outcomes are fictional. The sandbox is not production-ready: it would require secure backend storage, identity and consent infrastructure, integrations, legal and regulatory review, accessibility and security audits, real partner agreements, and independently validated financial policies before any real-world use. Browser storage can be cleared or modified by the user and is not suitable for personal data.

For the design review, exact validation results, deployment notes and remaining limitations, see [REVIEW.md](./REVIEW.md).

## Connected product workspace

Open `/workspace` for the newer connected employer and employee experience. The earlier `/demo` remains available. See [AUDIT.md](./AUDIT.md) for the founder walkthrough, observed checks, audit findings, and production dependencies. This is a local synthetic sandbox; it is not a live financial service and must not be used for personal information.
