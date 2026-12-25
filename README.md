# Tesseract landing page

Next.js 16 (App Router, Turbopack) + Motion + Lenis. Linear-style: Inter, near-black, hairlines. Standalone package with its own `bun.lock`; it is not a workspace of the monorepo.

```bash
bun install --frozen-lockfile
bun run dev        # http://localhost:3100
bun run build && bun run start
bun run typecheck
```

## Content

- Copy, sections, downloads: `src/content/site.ts`
- Terms of Use: `src/content/terms.ts` (bump `updated` when editing)
- Privacy Policy: `src/content/privacy.ts` (bump `updated` when editing)
- Account deletion: `src/content/delete-account.ts`, served at `/delete-account`
- App screenshots: `public/screens/*.png`, captured from the real apps with invented demo data (projects `pocket-notes`, `atlas-web`, `orbit-desktop`, `trailhead`). Never capture a real sandbox: use demo data, so no project names, hosts or accounts are published.
  - Phone: `iphone-*.png`, 1206×2622 (402×874 at 3x), GitHub Dark theme, from the mobile app's web build with iPhone 17 safe areas (62 top, 34 bottom). The status bar and home indicator areas are left empty: `components/device.tsx` draws them with the iPhone 17 frame.
  - Desktop: `desktop-overview-github-dark.png`, 2560×1600, GitHub Dark theme, framed by `components/laptop.tsx`.
- To swap a screenshot, add the PNG under a new file name and update `src/content/site.ts`. Reusing a name can leave browsers showing the cached old image.

## Environment

Download buttons show "Coming soon" until their URL is set at build time:

| Variable | Button |
|---|---|
| `NEXT_PUBLIC_APP_STORE_URL` | App Store |
| `NEXT_PUBLIC_PLAY_STORE_URL` | Google Play |
| `NEXT_PUBLIC_APK_URL` | Android APK |
| `NEXT_PUBLIC_DESKTOP_URL` | Linux desktop app |
| `NEXT_PUBLIC_SANDBOX_URL` | Sandbox image |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Optional email shown on `/support` |
