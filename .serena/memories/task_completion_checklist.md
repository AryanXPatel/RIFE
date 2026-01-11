# Task Completion Checklist

When completing a task, ensure the following:

## 1. Type Safety
- [ ] No TypeScript errors (`npm run build` succeeds)
- [ ] Proper types for props and state

## 2. Linting
- [ ] Run `npm run lint` and fix any issues

## 3. Build Verification
- [ ] Run `npm run build` to ensure production build works
- [ ] Check for any build warnings

## 4. Visual Testing
- [ ] Run `npm run dev` and verify in browser
- [ ] Test responsive breakpoints (mobile, tablet, desktop)
- [ ] Verify smooth scroll navigation works
- [ ] Check hover states on buttons and cards

## 5. Code Quality
- [ ] Components follow existing patterns
- [ ] Use existing design tokens (CSS variables)
- [ ] Proper use of shadcn components where applicable

## 6. External Images
- [ ] If adding new image hosts, update `next.config.ts` remotePatterns
