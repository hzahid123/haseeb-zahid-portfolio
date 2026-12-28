# Haseeb Zahid — Portfolio

Personal portfolio of **Haseeb Zahid**, website builder & software developer (Lahore, Pakistan).
Built with **Next.js 15 + TypeScript**, metallic blue theme, 3D tilt cards and gradient orbs.

Live: https://haseeb-zahid-portfolio.vercel.app

## Admin panel

Go to `/admin` and log in with the admin password to manually manage:

1. **Services** — add, edit, delete
2. **Portfolio projects** — add, edit, delete
3. **Blog posts** — write, publish/unpublish, delete

Changes save to Vercel Blob storage and appear on the live site immediately.

## Environment variables

- `ADMIN_PASSWORD` — password for `/admin`
- `BLOB_READ_WRITE_TOKEN` — Vercel Blob store token (content storage)

## Develop

```bash
npm install
npm run dev
```
