# USMC Headquarters Website - Deployment Guide

## Project Overview
A professional 1940s WWII-themed USMC Headquarters website featuring:
- War office aesthetic with vintage styling
- Four branch command structure (MCRC, 1st MarDiv, Aviation Wing, Drill Team)
- Live Roblox API member count integration
- Recruitment hub with 3-step enlistment process
- Mobile-responsive design
- Sticky navigation and scroll-to-top functionality

## Technology Stack
- **Frontend:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Custom CSS with 1940s war office color palette
- **Fonts:** Special Elite (display) + Courier Prime (body)
- **API Integration:** Roblox Groups API with CORS proxy fallback

## Color Palette
- Olive Drab: `#556B2F` (primary background)
- Khaki: `#C3B091` (accents)
- Aged Paper: `#F5F5DC` (light background)
- Sepia Dark: `#2C1810` (text)
- Brass: `#B8860B` (highlights)
- Crimson: `#8B1A1A` (alerts/stamps)

## Deployment Options

### Option 1: GitHub Pages (Free)
1. Push code to GitHub repository
2. Enable GitHub Pages in repository settings
3. Set source to `dist` folder
4. Website will be available at `https://username.github.io/usmc-headquarters`

### Option 2: Vercel (Free)
1. Connect GitHub repository to Vercel
2. Vercel automatically detects Vite project
3. Deploy with one click
4. Get custom domain support

### Option 3: Netlify (Free)
1. Connect GitHub repository to Netlify
2. Set build command: `pnpm build`
3. Set publish directory: `dist`
4. Deploy automatically on push

### Option 4: Self-Hosted (VPS/Server)
1. Build project: `pnpm build`
2. Copy `dist` folder to server
3. Serve with Nginx or Apache:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       root /var/www/usmc-headquarters/dist;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

## Local Development

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)

### Setup
```bash
cd usmc-headquarters
pnpm install
pnpm dev
```

Dev server runs on `http://localhost:5173`

### Build for Production
```bash
pnpm build
```

Output files in `dist/` folder

### Preview Production Build
```bash
pnpm preview
```

## Environment Variables
No environment variables required. The Roblox API endpoint is hardcoded:
- Group ID: `35994504`
- Endpoints: 
  - Primary: `https://groups.roblox.com/v1/groups/35994504`
  - Fallback: `https://corsproxy.io/?https://groups.roblox.com/v1/groups/35994504`

## Key Features

### Live Member Count
- Fetches current group member count from Roblox API
- Animated count-up display
- CORS proxy fallback for browser compatibility
- Graceful error handling with fallback message

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px (tablet), 480px (mobile)
- Sticky navbar with mobile menu
- Touch-friendly buttons and spacing

### Accessibility
- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- High contrast colors for readability

## File Structure
```
usmc-headquarters/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx/css
│   │   ├── HeroSection.tsx/css
│   │   ├── StrengthMeter.tsx/css
│   │   ├── CommandStructure.tsx/css
│   │   ├── RecruitmentHub.tsx/css
│   │   ├── Archives.tsx/css
│   │   ├── Footer.tsx/css
│   │   └── ScrollToTop.tsx/css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── dist/
│   ├── index.html
│   ├── assets/
│   │   ├── index-*.css
│   │   └── index-*.js
│   └── favicon.svg
├── package.json
├── tsconfig.json
├── vite.config.ts
└── DEPLOYMENT.md
```

## Customization

### Colors
Edit CSS variables in `src/index.css`:
```css
:root {
  --olive-drab: #556B2F;
  --khaki: #C3B091;
  /* ... etc */
}
```

### Content
- Hero title: `src/components/HeroSection.tsx`
- Branch details: `src/components/CommandStructure.tsx`
- Enlistment steps: `src/components/RecruitmentHub.tsx`
- Archive categories: `src/components/Archives.tsx`

### Links
Update Roblox/Discord links in:
- `src/components/HeroSection.tsx`
- `src/components/RecruitmentHub.tsx`
- `src/components/Footer.tsx`

## Performance Optimization
- Vite provides optimized builds with code splitting
- CSS is minified and bundled
- Images use optimized formats (webp)
- Lazy loading for images via CSS background-image

## Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Roblox API Not Loading
- Check browser console for CORS errors
- Verify Group ID is correct (35994504)
- CORS proxy fallback should handle most cases
- If still failing, member count will show error message

### Styling Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Verify fonts are loading from Google Fonts
- Check CSS variables in `:root` are defined

### Build Errors
- Delete `node_modules` and `pnpm-lock.yaml`
- Run `pnpm install` again
- Ensure Node.js version is 18+

## Support & Maintenance
- Update dependencies: `pnpm up`
- Check for security vulnerabilities: `pnpm audit`
- Monitor Roblox API changes for breaking updates

## License
Fan-made project for USMC [1940s] Roblox group. Not affiliated with the U.S. Marine Corps.
