# Notes for coding agents

- Scope experimental homepage palette tokens to the route-aware `.landing-theme` wrapper; shared navigation and footer inherit the trial only on the homepage, keeping other pages unchanged.
- Deploys are prebuilt to Vercel (see SECURITY_AUDIT.md §10); `vercel.json` is ignored, so HTTP headers live in `src/lib/security-headers.ts`.
- Production for kinesphere.in runs on Hostinger as a Node.js app, built from GitHub `main` on every push with `npm run build:hostinger` (Nitro `node-server` preset, entry `.output/server/index.mjs`). The domain stays registered at GoDaddy, which keeps its DNS. `SITE_URL` in `src/lib/site-data.ts` is the only indexable host; `src/server.ts` redirects www to it.
