# Research: Dog Training Website

**Feature**: 001-dogtraining-website  
**Date**: 2026-01-08  
**Purpose**: Resolve technical unknowns and establish best practices for implementation

## Research Tasks Completed

### 1. Next.js Static Export Configuration

**Question**: How to configure Next.js 14 for pure static site generation?

**Decision**: Use Next.js 14+ App Router with `output: 'export'` in next.config.js

**Rationale**: 
- App Router is the modern, recommended approach for Next.js 14+
- Static export (`output: 'export'`) generates pure HTML/CSS/JS files
- All pages can be pre-rendered at build time since no dynamic data
- Supports image optimization through next/image with static export

**Implementation Details**:
```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true // Required for static export
  }
}
module.exports = nextConfig
```

**Alternatives Considered**:
- Gatsby: More complex setup, React Query adds overhead
- Astro: Excellent for static sites but team less familiar with framework
- Plain HTML/CSS: Harder to maintain, no component reusability
- Next.js chosen for React familiarity, excellent DX, and simple static export

---

### 2. Styling Approach for Sleek, Modern Design

**Question**: What styling solution best supports responsive, modern aesthetics?

**Decision**: Tailwind CSS v3+ with custom design tokens

**Rationale**:
- Utility-first approach enables rapid UI development
- Mobile-first responsive design built-in
- Easy to create custom color palettes and design system
- Small bundle size with purging unused styles
- Excellent for creating "sleek, standout" designs with custom configurations

**Implementation Details**:
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: { /* custom brand colors */ },
        secondary: { /* accent colors */ }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  }
}
```

**Alternatives Considered**:
- CSS Modules: More boilerplate, harder to maintain consistency
- Styled Components: Runtime overhead, not ideal for static sites
- Plain CSS: Lacks modern design system features
- Tailwind chosen for speed, consistency, and mobile-first approach

---

### 3. Data Structure for Mocked Training Programs

**Question**: How to structure and store mocked data for type safety?

**Decision**: TypeScript interfaces with data in separate modules

**Rationale**:
- Type safety prevents runtime errors
- Centralized data files easy to maintain and update
- Can be easily replaced with API calls in future if needed
- IDE autocomplete improves developer experience

**Implementation Details**:
```typescript
// types/index.ts
export interface TrainingProgram {
  id: string;
  category: 'family-pet' | 'hunting' | 'protection';
  name: string;
  description: string;
  duration: string;
  price: string;
  features: string[];
  imageUrl: string;
}

// data/training-programs.ts
export const trainingPrograms: TrainingProgram[] = [
  // ... mocked data
];
```

**Alternatives Considered**:
- JSON files: No type safety, harder to validate
- Hardcoded in components: Hard to maintain, not DRY
- External CMS: Out of scope, adds complexity
- TypeScript modules chosen for type safety and maintainability

---

### 4. Image Optimization Strategy

**Question**: How to optimize images for performance while maintaining quality?

**Decision**: Use next/image with responsive sizing, WebP format, and lazy loading

**Rationale**:
- Automatic format conversion to WebP for smaller file sizes
- Responsive images serve appropriate sizes per viewport
- Lazy loading improves initial page load performance
- Meets Core Web Vitals LCP requirement (<2.5s)

**Implementation Details**:
- Source images in public/images/
- Use next/image component with width/height props
- Configure sizes prop for responsive images
- Enable priority loading for hero images

**Alternatives Considered**:
- Manual optimization: Time-consuming, error-prone
- CDN-based optimization: Adds external dependency
- Plain img tags: No optimization, poor performance
- next/image chosen for automatic optimization and Next.js integration

---

### 5. Accessibility Implementation Best Practices

**Question**: How to ensure WCAG 2.1 AA compliance throughout the site?

**Decision**: Semantic HTML + ARIA labels + keyboard navigation + color contrast testing

**Rationale**:
- Semantic HTML (nav, main, article) provides structure
- ARIA labels supplement where semantic HTML insufficient
- Keyboard navigation ensures usability without mouse
- Automated testing catches common issues early

**Implementation Details**:
- Use semantic HTML5 elements
- Add aria-label, aria-describedby where needed
- Ensure focus states visible on all interactive elements
- Test with axe-core browser extension
- Verify color contrast ratios meet AA standards (4.5:1 for text)
- Implement skip links for keyboard navigation

**Testing Tools**:
- Lighthouse (automated testing)
- axe DevTools browser extension
- Manual keyboard navigation testing
- Screen reader testing (VoiceOver/NVDA)

**Alternatives Considered**:
- Accessibility as afterthought: Results in retrofitting issues
- Third-party accessibility widgets: Band-aid solution, not true accessibility
- Built-in from start chosen to ensure proper implementation

---

### 6. Responsive Design Breakpoints

**Question**: What breakpoints best support mobile-first design from 320px to 2560px?

**Decision**: Use Tailwind's default breakpoints with custom additions if needed

**Rationale**:
- Tailwind defaults (sm: 640px, md: 768px, lg: 1024px, xl: 1280px, 2xl: 1536px) cover most devices
- Mobile-first approach ensures base styles work on smallest screens
- Container max-width prevents excessive line lengths on ultra-wide displays

**Implementation Details**:
```css
/* Mobile first (320px+) - base styles */
.hero { /* mobile styles */ }

/* Tablet (768px+) */
@media (min-width: 768px) {
  .hero { /* tablet adjustments */ }
}

/* Desktop (1024px+) */
@media (min-width: 1024px) {
  .hero { /* desktop styles */ }
}
```

**Test Viewports**:
- Mobile: 320px, 375px, 414px
- Tablet: 768px, 834px
- Desktop: 1024px, 1440px, 1920px
- Ultra-wide: 2560px

---

### 7. FAQ Page Interaction Pattern

**Question**: What interaction pattern best serves FAQ content on mobile and desktop?

**Decision**: Accordion pattern with expand/collapse functionality

**Rationale**:
- Reduces initial page height, improves scannability
- Works well on mobile (less scrolling)
- Standard pattern users are familiar with
- Accessible when implemented properly with ARIA

**Implementation Details**:
- Use details/summary HTML5 elements for native accordion
- Or implement custom accordion with proper ARIA attributes
- Smooth transitions for expand/collapse
- Keyboard accessible (Enter/Space to toggle)
- One question expanded by default for SEO

**Alternatives Considered**:
- All expanded: Too much scrolling on mobile
- Separate pages per question: Over-engineered, poor UX
- Search functionality: Out of scope, adds complexity
- Accordion chosen for simplicity and mobile optimization

---

## Summary of Technology Choices

| Component | Technology | Justification |
|-----------|-----------|---------------|
| Framework | Next.js 14 (App Router) | Static export, modern patterns, React familiarity |
| Styling | Tailwind CSS | Mobile-first, rapid development, design consistency |
| Language | TypeScript | Type safety, better DX, catches errors early |
| Testing | Jest + React Testing Library + Playwright | Component, integration, and E2E coverage |
| Images | next/image + WebP | Automatic optimization, responsive, lazy loading |
| Deployment | Static export to Vercel/Netlify | Simple, fast, CDN-backed, automatic HTTPS |

## Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "autoprefixer": "^10.4.16",
    "eslint": "^8.56.0",
    "eslint-config-next": "^14.0.0",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.3.0",
    "@playwright/test": "^1.40.0",
    "@testing-library/react": "^14.1.2",
    "@testing-library/jest-dom": "^6.1.5",
    "jest": "^29.7.0",
    "jest-environment-jsdom": "^29.7.0"
  }
}
```

## Risk Mitigation

| Risk | Mitigation Strategy |
|------|---------------------|
| Images too large, affecting performance | Use next/image optimization, compress source images, implement lazy loading |
| Accessibility violations | Test early with axe-core, manual keyboard testing, semantic HTML first |
| Mobile layout breaks | Mobile-first CSS, test on real devices, use responsive design patterns |
| Static export limitations discovered late | Verify static export works in development, document any limitations |
| Bundle size too large | Tree-shake unused code, minimize dependencies, analyze with next/bundle-analyzer |

## Next Steps

1. ✅ Research complete - all technical decisions documented
2. → Proceed to Phase 1: Create data-model.md
3. → Proceed to Phase 1: Create contracts/ (component APIs)
4. → Proceed to Phase 1: Create quickstart.md
5. → Update agent context with new technologies
