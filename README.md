# Horyzon Property Management

Internal property management app for Horyzon Properties. Built with React + Vite.

## Quick Deploy to Vercel

### 1. Clone your repo and add the project files

```bash
git clone https://github.com/HerreraGabe11/horyzon.git
cd horyzon
```

If the repo already has files, clear them first (or work in a fresh branch). Then copy all the project files into the repo folder so it looks like this:

```
horyzon/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    └── App.jsx
```

### 2. Test locally (optional but recommended)

```bash
npm install
npm run dev
```

This starts the dev server at `http://localhost:5173`. Open it to confirm everything works.

### 3. Push to GitHub

```bash
git add .
git commit -m "Initial commit — Horyzon Property Management app"
git push origin main
```

### 4. Vercel auto-deploys

Since your Vercel project is already connected to the repo, it will detect the push and build automatically. The default Vite settings work out of the box with Vercel — no extra configuration needed.

Your app will be live at the URL Vercel assigns (visible in your Vercel dashboard).

## Vercel Settings (should auto-detect, but just in case)

If Vercel asks for build settings:

| Setting          | Value          |
|------------------|----------------|
| Framework Preset | Vite           |
| Build Command    | `npm run build`|
| Output Directory | `dist`         |
| Install Command  | `npm install`  |

## Development

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build locally
```
