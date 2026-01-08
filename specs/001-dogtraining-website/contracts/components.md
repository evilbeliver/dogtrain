# Component Contracts

**Feature**: 001-dogtraining-website  
**Purpose**: Define component interfaces and prop contracts

## Overview

This document defines the prop interfaces for all React components in the dog training website. Components are organized by their role in the application.

---

## Page Components

### HomePage (app/page.tsx)

**Purpose**: Landing page with hero and featured offering

**Props**: None (page component)

**Data Dependencies**:
- Imports `heroContent` from `data/hero-content`
- Imports `featuredProgram` from `data/featured-offering`

**Renders**:
- `<Hero />`
- `<FeaturedProgram />`

---

### TrainingPage (app/training/page.tsx)

**Purpose**: Display all training programs organized by category

**Props**: None (page component)

**Data Dependencies**:
- Imports `trainingPrograms` from `data/training-programs`

**Renders**:
- Multiple `<TrainingCard />` components

---

### AboutPage (app/about/page.tsx)

**Purpose**: Display trainer profile and credentials

**Props**: None (page component)

**Data Dependencies**:
- Imports `trainerProfile` from `data/trainer-profile`

**Renders**: Direct markup with profile data

---

### FAQPage (app/faq/page.tsx)

**Purpose**: Display frequently asked questions

**Props**: None (page component)

**Data Dependencies**:
- Imports `faqs` from `data/faqs`

**Renders**:
- Multiple `<FAQItem />` components

---

## Layout Components

### RootLayout (app/layout.tsx)

**Purpose**: Root layout with navigation and footer

**Props**:
```typescript
{
  children: React.ReactNode
}
```

**Renders**:
- `<Navigation />`
- `{children}` (page content)
- `<Footer />`

---

### Navigation (components/Navigation.tsx)

**Purpose**: Site navigation header

**Props**: None

**Data Dependencies**:
- Imports `navigationItems` from `data/navigation`

**Behavior**:
- Displays horizontal nav menu (desktop)
- Responsive hamburger menu (mobile)
- Highlights current page

**Accessibility**:
- Semantic `<nav>` element
- Keyboard accessible
- ARIA labels for mobile menu toggle

---

### Footer (components/Footer.tsx)

**Purpose**: Site footer with links and info

**Props**: None

**Data Dependencies**:
- Imports `navigationItems` from `data/navigation`

**Behavior**:
- Displays navigation links
- Copyright notice
- Responsive layout

---

## Feature Components

### Hero (components/Hero.tsx)

**Purpose**: Landing page hero section

**Props**:
```typescript
interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage: string;
}
```

**Example Usage**:
```tsx
<Hero
  headline="Transform Your Dog"
  subheadline="Professional training programs..."
  ctaText="Explore Training Programs"
  ctaLink="/training"
  backgroundImage="/images/hero/hero-bg.jpg"
/>
```

**Accessibility**:
- Semantic heading structure (h1 for headline)
- Alt text for background image
- High contrast text overlay

**Responsive**:
- Full viewport height on desktop
- Adjusted height on mobile
- Readable text sizing at all breakpoints

---

### FeaturedProgram (components/FeaturedProgram.tsx)

**Purpose**: Showcase featured training offering

**Props**:
```typescript
interface FeaturedProgramProps {
  program: TrainingProgram;
}
```

**Example Usage**:
```tsx
<FeaturedProgram program={featuredProgram} />
```

**Behavior**:
- Display program name, tagline, description
- Show key features list
- Link to training page for more details

**Accessibility**:
- Semantic article structure
- Clear heading hierarchy
- Link with descriptive text

**Responsive**:
- Two-column layout (desktop)
- Single column (mobile)
- Image adjusts size responsively

---

### TrainingCard (components/TrainingCard.tsx)

**Purpose**: Display individual training program summary

**Props**:
```typescript
interface TrainingCardProps {
  program: TrainingProgram;
  variant?: 'default' | 'featured';
}
```

**Example Usage**:
```tsx
<TrainingCard 
  program={familyPetProgram}
  variant="default"
/>
```

**Behavior**:
- Display program thumbnail, name, tagline
- Show duration and price
- Expandable to show full features (optional interaction)

**Accessibility**:
- Semantic article structure
- Image with alt text
- Interactive elements keyboard accessible

**Responsive**:
- Grid layout adjusts columns (3 → 2 → 1)
- Image maintains aspect ratio
- Readable text at all sizes

---

### FAQItem (components/FAQItem.tsx)

**Purpose**: Accordion-style FAQ question/answer

**Props**:
```typescript
interface FAQItemProps {
  question: string;
  answer: string;
  defaultExpanded?: boolean;
}
```

**Example Usage**:
```tsx
<FAQItem 
  question="How long does training take?"
  answer="Training duration varies..."
  defaultExpanded={false}
/>
```

**Behavior**:
- Click/tap to expand/collapse answer
- Smooth animation on expand/collapse
- Only one item expanded at a time (optional)

**Accessibility**:
- Uses `<details>` and `<summary>` elements OR
- Custom implementation with proper ARIA attributes
  - `role="button"`
  - `aria-expanded`
  - `aria-controls`
- Keyboard accessible (Enter/Space to toggle)

**Responsive**:
- Full width on all screen sizes
- Comfortable tap targets on mobile

---

## Shared Type Definitions

All components import types from `types/index.ts`:

```typescript
// types/index.ts

export interface TrainingProgram {
  id: string;
  category: 'family-pet' | 'hunting' | 'protection';
  name: string;
  tagline: string;
  description: string;
  duration: string;
  price: string;
  features: string[];
  imageUrl: string;
  isFeatured: boolean;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  order: number;
}

export interface TrainerProfile {
  name: string;
  title: string;
  bio: string;
  experience: string;
  certifications: string[];
  philosophy: string;
  mission: string;
  imageUrl: string;
  achievements?: string[];
}

export interface NavigationItem {
  label: string;
  href: string;
  order: number;
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage: string;
}
```

---

## Component Testing Requirements

Each component should have:

1. **Unit Tests**: Test rendering with different props
2. **Accessibility Tests**: Verify ARIA attributes, keyboard navigation
3. **Responsive Tests**: Test at different viewport sizes
4. **Integration Tests**: Test within page context

Example test structure:
```typescript
describe('TrainingCard', () => {
  it('renders program information correctly', () => {});
  it('displays featured variant styling', () => {});
  it('is keyboard accessible', () => {});
  it('meets accessibility standards', () => {});
});
```

---

## Component Composition

```
RootLayout
├── Navigation
├── Page Content
│   ├── HomePage
│   │   ├── Hero
│   │   └── FeaturedProgram
│   ├── TrainingPage
│   │   └── TrainingCard (×3)
│   ├── AboutPage
│   └── FAQPage
│       └── FAQItem (×10-15)
└── Footer
```

---

## Styling Conventions

All components use Tailwind CSS utility classes:

- Consistent spacing scale (4, 8, 16, 24, 32px)
- Shared color palette from tailwind.config.js
- Responsive breakpoints: sm, md, lg, xl
- Mobile-first approach (base styles for mobile, then media queries up)

Example:
```tsx
<div className="container mx-auto px-4 md:px-6 lg:px-8">
  <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold">
    {headline}
  </h1>
</div>
```
