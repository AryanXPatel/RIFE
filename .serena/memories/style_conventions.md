# Code Style & Conventions

## TypeScript
- Strict TypeScript with proper typing
- Use interfaces for component props (e.g., `ProductCardProps`)
- Export types alongside components

## React Components
- Functional components with arrow functions
- Client components marked with `"use client"` directive
- Props destructured in function signature
- Named exports (not default exports for components)

## File Naming
- kebab-case for files: `environment-section.tsx`, `product-card.tsx`
- PascalCase for component names: `EnvironmentSection`, `ProductCard`

## Styling
- Tailwind CSS utility classes
- Custom CSS variables for design tokens in `globals.css`
- Use `cn()` helper for conditional class merging
- Font family via CSS variable: `font-[family-name:var(--font-display)]`

## Design System Colors
```css
--primary: #e11d48;        /* Rose accent */
--primary-dark: #be123c;
--text-main: #171717;
--text-muted: #737373;
--surface: #ffffff;
--surface-subtle: #fafafa;
--border-subtle: #e5e5e5;
```

## Component Organization
- Layout components in `components/layout/`
- Page sections in `components/sections/`
- Reusable UI in `components/ui/`
- shadcn components go in `components/ui/`
