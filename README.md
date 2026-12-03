# Build with Rodz: n8n workflows

Astro static site. Your name, intro and links live in `src/site.ts`.

## Run it on your PC

```
npm install
npm run dev
```

Open http://localhost:4321

## Add a new workflow

1. In n8n: **⋯ → Download**. Open the `.json` and check it has no chat IDs, tokens or keys pasted into nodes.
2. Put it in `public/workflows/` with a screenshot of the canvas (`.png`).
3. Copy `src/content/workflows/_template.md`, rename it (e.g. `invoice-bot.md`) and fill it in.
4. `git push`. Vercel rebuilds the site.

## Deploy to Vercel (first time)

1. Push this folder to a new GitHub repo.
2. On vercel.com: **Add New → Project → Import** the repo. It detects Astro. Click **Deploy**.
