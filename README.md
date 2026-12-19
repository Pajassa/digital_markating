# Tesoap Lab — Digital Growth Agency Website

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · React Hook Form + Zod

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL and LEAD_WEBHOOK_URL
npm run dev                  # http://localhost:3000
npm run typecheck && npm run lint && npm run build
```

- Brand, contact, WhatsApp, socials, certifications, client logos: `src/config/site.ts`
- Content: `src/data/*` (services, case studies, industries, testimonials, blog)
- Lead delivery boundary: `src/lib/leads.ts` (currently a JSON webhook)

Placeholder content is flagged in the UI (`isDemo` / `isSample`) and must be replaced before launch.

## CI/CD

`.github/workflows/ci.yml` runs automatically on every pull request and every push to `main`:

1. **CI**: `npm ci`, type check, production build, and lint (in a parallel job).
2. **CD** (pushes to `main` only, after CI passes): SSH into the Contabo server, the same one the Pajasa website deploys to, then pull `main`, `npm ci`, `npm run build`, restart the live pm2 app and check that tesoap.com answers.

Repository **secrets** (Settings → Secrets and variables → Actions), the same values as the `pajasa_website` repo, or set once as organization secrets for `Pajassa`:

| Secret | Value |
| --- | --- |
| `SSH_HOST` | Server IP or hostname |
| `SSH_USER` | SSH user |
| `SSH_KEY` | Private key whose public key is in the server's `authorized_keys` |
| `SSH_PORT` | Optional, defaults to 22 |

Optional repository **variables** (defaults shown):

| Variable | Default |
| --- | --- |
| `DEPLOY_PATH` | `/home/digital_markating` |
| `PM2_APP` | `digital-markating` (the pm2 app that serves tesoap.com) |
| `NEXT_PUBLIC_SITE_URL` | `https://tesoap.com` (used for the CI build and the post-deploy check) |

After building, the deploy restarts `PM2_APP`, checks that it runs from `DEPLOY_PATH`, and fails unless `https://tesoap.com` answers. Production env values (`LEAD_WEBHOOK_URL` and so on) go in `DEPLOY_PATH/.env.local` on the server.
