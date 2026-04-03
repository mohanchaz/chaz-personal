# Mohan — Personal Website

Built with **React 18 + TypeScript + Vite**. Deployable to **Cloudflare Pages** in minutes.

## Stack
- React 18 + TypeScript
- Vite 6 (build tool)
- CSS Modules (scoped styles, zero runtime)
- Custom scroll-driven animation engine (no heavy libraries)

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Cloudflare Pages

### Option A — Git (recommended)
1. Push this repo to GitHub / GitLab
2. Go to [Cloudflare Pages](https://pages.cloudflare.com)
3. Connect your repo
4. Set build settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. Click **Save and Deploy** ✅

### Option B — Direct upload (Wrangler CLI)
```bash
npm run build
npx wrangler pages deploy dist --project-name mohan-site
```

## Personalise
- **Your name / bio** → `src/components/Hero.tsx` and `src/components/About.tsx`
- **Work panels** → `src/components/Work.tsx` (the `panels` array)
- **Hobbies** → `src/components/Hobbies.tsx` (the `hobbies` array)
- **Journey** → `src/components/Journey.tsx` (the `cards` array)
- **Social links** → `src/components/Contact.tsx`
- **Colours** → `src/index.css` (CSS variables in `:root`)
