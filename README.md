# Sri Pada – Sacred Mountain (ශ්‍රී පාදස්ථානය – සිරිපාදේ)

Designed & Developed by **RIXORA STUDIO** ([rixorastudio.rixorastudio.workers.dev](https://rixorastudio.rixorastudio.workers.dev/)).

An interactive digital exhibition, authentic Sri Pada photography archive, bilingual (English / Sinhala) heritage timeline, pilgrimage route guide, and integrated Sri Pada 1600 showcase dedicated to Sri Pada (Adam's Peak), Sri Lanka.

## Replacing Media Assets

All photographs, placeholders, and video links are centralized in `src/config/media.ts`. Authentic Creative Commons Sri Pada photographs live in `src/assets/photos/`, and any marked media placeholder can be replaced directly in `src/config/media.ts` along with licensed `.mp4` or official YouTube URLs.

## Development & Build

```bash
npm install
npm run dev
npm run build
```

## Cloudflare Workers Deployment

Configured via `wrangler.jsonc` serving `./dist` with single-page-application fallback:

```bash
bun run build
npx wrangler deploy
```
