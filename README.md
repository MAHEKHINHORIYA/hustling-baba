# Hustling Baba — Instagram Bio Series Website

A lightweight, mobile-first editorial link-in-bio archive for **@hustling.baba**, built to organize multi-part animated Instagram Reels into clear series so viewers never lose track of episode order.

## Updating Episodes & Pasting Instagram Reel Links

Everything on the page is controlled from one file: [`data/series.json`](data/series.json).

1. **Add your live Instagram Reel URLs:**
   Open `data/series.json` and replace the `"reelUrl"` values for Episode `01` and Episode `02` with your actual Instagram Reel URLs (e.g. `https://www.instagram.com/reel/XXXXXXXXX/`).
2. **Release Episode 03 (or add a new episode):**
   Change `"status": "upcoming"` to `"status": "live"`, update `"duration"` (e.g. `"0:45"`), and paste its `"reelUrl"`.
3. **Add a new Series (e.g. Chanakya or Mahabharat):**
   Add a new object inside the `"series"` array in `data/series.json` and remove it from `"upcomingSeries"`.

## Deploying to Vercel

This is a static site with zero build dependencies, so it deploys to Vercel in seconds:

- **Option A (Vercel CLI):**
  ```bash
  cd hustling-baba-web
  npx vercel
  ```
- **Option B (GitHub + Vercel Dashboard):**
  Push the `hustling-baba-web` folder to a GitHub repo, import it in [vercel.com](https://vercel.com), leave Framework Preset as **Other**, and click **Deploy**.
