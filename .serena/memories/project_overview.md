# RIFE India Landing Page

## Purpose
Premium, minimalist landing page for RIFE Technologies India (rifeindia.com) - a company specializing in mounting solutions, ergonomic furniture, healthcare solutions, and AI robotics since 2001.

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui components
- **Icons:** Lucide React
- **Fonts:** Space Grotesk (via next/font)

## Project Structure
```
src/
├── app/
│   ├── layout.tsx       # Root layout with fonts, metadata
│   ├── page.tsx         # Main landing page with product data
│   └── globals.css      # Tailwind + RIFE design tokens
├── components/
│   ├── layout/          # Header, Footer
│   ├── sections/        # Hero, EnvironmentSection, ProductFinder
│   └── ui/              # shadcn components + ProductCard
└── lib/
    └── utils.ts         # cn() helper
```

## Key Components
- **EnvironmentSection** - Reusable two-column layout for Studio/Clinical/Home sections
- **ProductCard** - Product display with image, specs, price, hover effects
- **Header** - Client component with mobile menu state
- **Footer** - 4-column layout with newsletter signup

## Reference Files
- `prd.md` - Full Product Requirements Document
- `code.html` - Original static HTML prototype
- `CLAUDE.md` - Development guidance
