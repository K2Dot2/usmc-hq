# Quick Start Guide

## Development
```bash
cd usmc-headquarters
pnpm install
pnpm dev
```
Open http://localhost:5173

## Production Build
```bash
pnpm build
```
Files ready in `dist/` folder

## Deploy to Vercel
```bash
npm install -g vercel
vercel
```

## Deploy to Netlify
Push to GitHub, connect repo to Netlify, done!

## Deploy to GitHub Pages
```bash
git push origin main
# Enable GitHub Pages in settings
```

## Key Files to Edit
- **Colors:** `src/index.css` (CSS variables)
- **Hero Section:** `src/components/HeroSection.tsx`
- **Branches:** `src/components/CommandStructure.tsx`
- **Recruitment:** `src/components/RecruitmentHub.tsx`
- **Links:** Update Roblox/Discord URLs in components

## Roblox Group ID
Currently set to: `35994504`
Change in: `src/components/StrengthMeter.tsx`

## Support
See DEPLOYMENT.md for detailed instructions
