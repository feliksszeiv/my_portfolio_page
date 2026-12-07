# Cobalt Phoenix Team - portfolio

Single-page portfolio built with React + TypeScript + Vite. Commissions go through Formspree (`meakqrrl`), no backend.

## Develop

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build into dist/
npm run lint
```

## Artwork

Originals live in `references/artworks` (not committed). `npm run optimize-images` converts them to web-sized WebP in `public/art` and regenerates `src/data/artManifest.json`. Titles/ordering are in `src/data/artworks.ts`.

## Music

Drop `.mp3`, `.ogg`, `.wav`, `.m4a` or `.flac` files into `src/music/` and they appear in the player's song list (alongside the built-in generated ambience). The music fades out as you scroll past the hero.

## Deploy

Pushing to `main` builds and publishes to GitHub Pages through `.github/workflows/deploy.yml`. In the repo, set **Settings > Pages > Source** to **GitHub Actions** once.
