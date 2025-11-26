# BidBid.ca Audit Website

Professional audit website for BidBid.ca, built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 📦 Deployment on Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Next.js and configure the project
4. The site will be deployed automatically

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## 🛠️ Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Static typing
- **Tailwind CSS** - Utility styles
- **Framer Motion** - Interaction animations (hover, tap)
- **GSAP** - Advanced animations with ScrollTrigger
- **Lucide React** - Modern icons

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx       # Main layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Navbar.tsx       # Sticky navigation
│   ├── Hero.tsx         # Hero section
│   ├── QuickFindings.tsx
│   ├── RequestedFeatures.tsx
│   ├── AdditionalOpportunities.tsx
│   ├── CompetitorSnapshot.tsx
│   ├── Roadmap.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── data/
│   └── features.ts      # Feature data
├── types/
│   └── index.ts         # TypeScript types
└── package.json
```

## 🎨 Customization

- **Colors**: Modify `tailwind.config.ts` to change the palette
- **Content**: Edit files in `data/features.ts`
- **GSAP Animations**: Adjust animations in components (use `gsap.context()` for cleanup)
- **Framer Motion Animations**: Used for hover/tap interactions

## 📝 Notes

- The contact form is front-end only (no backend)
- All content is in English
- The site is fully responsive
