# Karim Morocco Tourism — Cloudflare Pages

## Cloudflare Pages settings

- Framework preset: Vite
- Build command: `pnpm install --frozen-lockfile && pnpm run build:cloudflare`
- Build output directory: `dist/public`
- Node.js version: 22
- Root directory: `/`

The project is a client-side React/Wouter site. The `client/public/assets/` directory contains the locally available images, and all former Manus storage references have been changed to `/assets/...`. The `_redirects` file keeps internal Wouter routes working on direct visits.

## GitHub export

Create a repository, copy this directory into it, and push the files. Then connect the repository from Cloudflare Pages. Do not commit `.env` files or secrets.
