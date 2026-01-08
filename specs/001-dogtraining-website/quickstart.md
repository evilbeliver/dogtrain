# Quickstart Guide: Dog Training Website

**Feature**: 001-dogtraining-website  
**Date**: 2026-01-08  
**Purpose**: Get the development environment up and running

## Prerequisites

- Node.js 18.17 or later
- npm or yarn package manager
- Git
- Code editor (VS Code recommended)

## Initial Setup

### 1. Install Dependencies

```bash
npm install
```

This installs:
- Next.js 14+ framework
- React 18
- Tailwind CSS
- TypeScript
- Testing libraries

### 2. Verify Installation

```bash
npm run dev
```

Development server should start at `http://localhost:3000`

---

## Project Structure Overview

```
dogtrain/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with nav
│   ├── page.tsx           # Home page
│   ├── training/          # Training page
│   ├── about/             # About page
│   └── faq/               # FAQ page
├── components/            # Reusable React components
├── data/                  # Mocked content data
├── types/                 # TypeScript type definitions
├── public/                # Static assets (images)
├── tests/                 # Test files
└── specs/                 # Feature specifications
```

---

## Development Workflow

### Running Development Server

```bash
npm run dev
```

- Opens browser at http://localhost:3000
- Hot reloading enabled
- TypeScript type checking active

### Building for Production

```bash
npm run build
```

- Generates static HTML/CSS/JS files
- Output in `out/` directory
- Optimizes images and assets

### Testing Static Export

```bash
npm run build
npx serve out
```

Tests the production build locally.

---

## Adding New Content

### Adding a Training Program

1. Open `data/training-programs.ts`
2. Add new program object:

```typescript
export const trainingPrograms: TrainingProgram[] = [
  // ... existing programs
  {
    id: "new-program",
    category: "family-pet", // or "hunting" or "protection"
    name: "New Program Name",
    tagline: "Catchy tagline here",
    description: "Program description...",
    duration: "8 weeks",
    price: "$699",
    features: [
      "Feature 1",
      "Feature 2",
      "Feature 3"
    ],
    imageUrl: "/images/training/new-program.jpg",
    isFeatured: false
  }
];
```

3. Add image to `public/images/training/`
4. Rebuild: `npm run dev` (auto-reloads)

### Adding FAQ Items

1. Open `data/faqs.ts`
2. Add new FAQ object:

```typescript
{
  id: "new-question",
  category: "General", // or "Training Process", "Costs", etc.
  question: "Your question here?",
  answer: "Your detailed answer here.",
  order: 10 // Higher = appears later
}
```

### Changing Featured Program

1. Open `data/featured-offering.ts`
2. Change which program is imported:

```typescript
import { trainingPrograms } from './training-programs';

// Change the index to feature different program
export const featuredProgram = trainingPrograms[0]; // 0 = first, 1 = second, etc.
```

---

## Styling Guide

### Using Tailwind Classes

```tsx
// Responsive spacing
<div className="p-4 md:p-8 lg:p-12">

// Responsive text sizes
<h1 className="text-2xl md:text-4xl lg:text-5xl">

// Responsive layout
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
```

### Custom Colors

Edit `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
        secondary: '#your-color'
      }
    }
  }
}
```

---

## Testing

### Run All Tests

```bash
npm test
```

### Run Specific Test

```bash
npm test TrainingCard
```

### Run E2E Tests

```bash
npm run test:e2e
```

Runs Playwright tests simulating user interactions.

---

## Common Tasks

### Adding a New Page

1. Create file in `app/` directory:
   ```
   app/contact/page.tsx
   ```

2. Define page component:
   ```tsx
   export default function ContactPage() {
     return (
       <main>
         <h1>Contact Us</h1>
         {/* page content */}
       </main>
     );
   }
   ```

3. Add to navigation in `data/navigation.ts`

### Optimizing Images

1. Place images in `public/images/`
2. Use next/image component:

```tsx
import Image from 'next/image';

<Image
  src="/images/training/program.jpg"
  alt="Description"
  width={600}
  height={400}
/>
```

### Checking Accessibility

1. Install axe DevTools browser extension
2. Open page in browser
3. Run axe scan
4. Fix any issues reported

---

## Build and Deploy

### Static Export Configuration

Already configured in `next.config.js`:

```javascript
module.exports = {
  output: 'export',
  images: {
    unoptimized: true
  }
}
```

### Build Production Bundle

```bash
npm run build
```

Output goes to `out/` directory.

### Deploy to Vercel

```bash
npm install -g vercel
vercel deploy
```

Or connect GitHub repo to Vercel dashboard for automatic deployments.

### Deploy to Netlify

1. Build: `npm run build`
2. Drag `out/` folder to Netlify drop zone
3. Or connect GitHub repo for automatic deployments

### Deploy to GitHub Pages

```bash
# Build
npm run build

# Add .nojekyll file
touch out/.nojekyll

# Deploy
git subtree push --prefix out origin gh-pages
```

---

## Troubleshooting

### Port 3000 Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Image Not Showing

- Check path is relative to `public/` directory
- Verify image file exists
- Check file extension matches exactly

### TypeScript Errors

```bash
# Check for type errors
npm run type-check

# Common fix: restart TypeScript server in VS Code
Cmd+Shift+P → "Restart TypeScript Server"
```

### Build Fails

```bash
# Clear Next.js cache
rm -rf .next

# Clear node_modules and reinstall
rm -rf node_modules
npm install

# Try build again
npm run build
```

---

## Useful Commands Reference

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run tests |
| `npm run lint` | Check code quality |
| `npm run type-check` | Check TypeScript types |
| `npm run test:e2e` | Run end-to-end tests |

---

## Next Steps

1. ✅ Setup complete - development server running
2. → Review mocked data in `data/` directory
3. → Customize content and images
4. → Test responsiveness at different screen sizes
5. → Run accessibility checks
6. → Build and deploy to hosting platform

---

## Getting Help

- Next.js Docs: https://nextjs.org/docs
- Tailwind Docs: https://tailwindcss.com/docs
- React Docs: https://react.dev
- TypeScript Docs: https://www.typescriptlang.org/docs

For project-specific questions, refer to:
- [spec.md](spec.md) - Feature requirements
- [plan.md](plan.md) - Implementation plan
- [data-model.md](data-model.md) - Data structure
- [contracts/components.md](contracts/components.md) - Component APIs
