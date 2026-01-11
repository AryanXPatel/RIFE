# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

RIFE India Landing Page - A premium, minimalist landing page for RIFE Technologies India (rifeindia.com), a company specializing in mounting solutions, ergonomic furniture, healthcare solutions, and AI robotics since 2001.

**Stack:** Next.js 15 + TypeScript + Tailwind CSS v4 + shadcn/ui

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## Architecture

### Directory Structure
```
src/
├── app/
│   ├── layout.tsx       # Root layout with Space Grotesk font, metadata
│   ├── page.tsx         # Main landing page with product data
│   └── globals.css      # Tailwind + RIFE design tokens + custom styles
├── components/
│   ├── layout/
│   │   ├── header.tsx   # Fixed navigation with mobile menu (client component)
│   │   └── footer.tsx   # 4-column footer with newsletter
│   ├── sections/
│   │   ├── hero.tsx            # Full-screen hero with background image
│   │   ├── environment-section.tsx  # Reusable for Studio/Clinical/Home
│   │   └── product-finder.tsx  # Dark CTA section with quiz prompt
│   └── ui/
│       ├── button.tsx      # shadcn button
│       ├── card.tsx        # shadcn card
│       ├── input.tsx       # shadcn input
│       └── product-card.tsx # Product display with image, specs, price
└── lib/
    └── utils.ts         # cn() helper from shadcn
```

### Key Files
- `src/app/page.tsx` - Contains all product data and assembles sections
- `src/app/globals.css` - RIFE design tokens as CSS variables
- `next.config.ts` - Image remote patterns for googleusercontent.com
- `components.json` - shadcn/ui configuration

### Design System (CSS Variables in globals.css)
```css
--primary: #e11d48;        /* Rose accent */
--primary-dark: #be123c;
--text-main: #171717;      /* Near black */
--text-muted: #737373;     /* Gray */
--surface: #ffffff;
--surface-subtle: #fafafa;
--border-subtle: #e5e5e5;
```

### Component Patterns

**EnvironmentSection** - Reusable two-column layout:
- Props: `id`, `label`, `title`, `description`, `products[]`, `image`, `imageTitle`, `reversed?`, `bgClass?`
- Used for Studio (#studio), Clinical (#clinical), Home (#home) sections

**ProductCard** - Product display:
- Props: `name`, `price`, `description`, `specs[]`, `image`, `imageAlt?`
- Hover effect: image scales to 110%

**Header** - Client component with mobile menu state

### Adding New Products
Edit `src/app/page.tsx` and add to the appropriate products array (studioProducts, clinicalProducts, homeProducts):
```typescript
{
  name: "Product Name",
  price: "₹X,XXX",
  description: "Short description",
  specs: ["Spec 1", "Spec 2", "Spec 3"],
  image: "https://...",
  imageAlt: "Alt text"
}
```

## Reference Files
- `prd.md` - Full Product Requirements Document
- `code.html` - Original static HTML prototype (archived)
- `screen.png` - Design reference image

## External Images
Images are hosted on Google Cloud (`lh3.googleusercontent.com`). The remote pattern is configured in `next.config.ts`.
 