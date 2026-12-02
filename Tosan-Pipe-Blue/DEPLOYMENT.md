# Tosan Pipe website

Complete React 19, TypeScript, Vite, and Tailwind CSS source for the Persian RTL Tosan Pipe website.

## Requirements

- Node.js 22
- pnpm 10.34.3

## Run locally

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

## Production build

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm build
```

The deployable production files are generated in `dist/`.

## Deploy on Netlify

### Upload this source repository

1. Extract the ZIP.
2. Push the extracted project to a Git repository.
3. In Netlify, choose **Add new site → Import an existing project**.
4. Select the repository.
5. Netlify reads `netlify.toml` automatically:
   - Build command: `pnpm build`
   - Publish directory: `dist`
   - Node.js: 22
6. Select **Deploy**.

### Manual deploy

The ZIP also contains a verified `dist/` folder. Drag that folder into Netlify Drop for a manual static deployment.

## Included

- All React and TypeScript source files
- Complete responsive CSS and Tailwind setup
- Original uploaded logo and product images
- Locally bundled Vazirmatn font files (weights 400, 500, 600, and 700)
- Vite, TypeScript, and Figma site configuration
- Exact pnpm dependency lockfile
- Netlify build configuration and SPA fallback
- Verified production build in `dist/`

No environment variables or backend services are required.
