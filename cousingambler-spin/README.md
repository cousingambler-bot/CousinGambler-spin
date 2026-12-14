# CousinGambler Spin

A Next.js starter for the CousinGambler Spin experience.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current status

This is a **front-end prototype**. The spin result and points are demo-only and stored in the current browser's local storage. They are not secure, are not shared between users, and have no cash value.

Before a public rewards launch, connect:
- Supabase Auth and database with server-side validation
- Kick OAuth using registered application credentials and verified redirect URLs
- Server-side spin cooldown and prize selection
- Admin authorization and audit logs
- Abuse prevention and clear reward terms

Never put private API keys or OAuth client secrets in browser code or commit them to GitHub.
