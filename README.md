# Bidhaan (prototype)

```
app/            routes (page.tsx = landing, register/, api/register/)
components/     UI components (Hero, icons, RegistrationCard)
hooks/          custom React hooks
lib/            server helpers (store.ts)
types/          shared TypeScript types
public/         static files, served from "/"
  images/       photos, illustrations   -> /images/x.png
  icons/        svg icons, logo         -> /icons/logo.svg
  fonts/        local font files
  docs/         PDFs and downloads
data/           local JSON storage (git-ignored)
```

Use static files as `<img src="/images/x.png" />` or `next/image`. Do not write `public` in the URL.

Run: `npm install` then `npm run dev`.
