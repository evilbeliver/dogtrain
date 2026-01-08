---
description: "Task list for dog training website implementation"
---

# Tasks: Dog Training Website

**Input**: Design documents from `/specs/001-dogtraining-website/`
**Prerequisites**: plan.md (✓), spec.md (✓), research.md (✓), data-model.md (✓), contracts/ (✓), quickstart.md (✓)

**Tests**: Tests are OPTIONAL per spec - included for quality assurance but not blocking MVP delivery.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## MVP Strategy

**Suggested MVP**: User Story 1 (Landing Page) - This delivers immediate value and establishes the foundation for all other pages.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and foundational structure that blocks all user stories

### Tasks

- [x] T001 Initialize Next.js 14 project with TypeScript and App Router in repository root
- [x] T002 Configure static export in next.config.js with output: 'export' and images.unoptimized: true
- [x] T003 Install and configure Tailwind CSS with postcss and autoprefixer in repository root
- [x] T004 Configure TypeScript in tsconfig.json with strict mode and path aliases
- [x] T005 Configure ESLint in .eslintrc.json with Next.js and TypeScript rules
- [x] T006 Create package.json scripts for dev, build, test, and lint commands
- [x] T007 Create directory structure: app/, components/, data/, types/, public/images/, tests/
- [x] T008 Configure Tailwind in tailwind.config.js with custom colors and responsive breakpoints
- [x] T009 Create app/globals.css with Tailwind imports and base styles
- [x] T010 Create app/favicon.ico for site branding

**Validation**: Run `npm run dev` and verify Next.js development server starts successfully. ✓ PASSED

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared components and data structures required by all user stories

### Type Definitions

- [x] T011 [P] Create TrainingProgram interface in types/index.ts
- [x] T012 [P] Create FAQItem interface in types/index.ts
- [x] T013 [P] Create TrainerProfile interface in types/index.ts
- [x] T014 [P] Create NavigationItem interface in types/index.ts
- [x] T015 [P] Create HeroContent interface in types/index.ts

### Shared Data

- [x] T016 [P] Create navigationItems data array in data/navigation.ts with Home, Training, About, FAQ links
- [x] T017 Create trainingPrograms data array in data/training-programs.ts with 3 programs (family-pet, hunting, protection)
- [x] T018 Create featuredProgram export in data/featured-offering.ts referencing one program from training-programs

### Shared Layout Components

- [x] T019 Create Navigation component in components/Navigation.tsx with responsive menu
- [x] T020 Create Footer component in components/Footer.tsx with navigation links and copyright
- [x] T021 Create RootLayout in app/layout.tsx with Navigation, children slot, and Footer

**Validation**: Run `npm run dev` and verify navigation appears on all routes. ✓ PASSED

---

## Phase 3: User Story 1 - Landing Page with Featured Offering (P1)

**Story Goal**: Deliver compelling landing page that captures visitor attention and showcases featured training program

**Independent Test**: Navigate to homepage (/) and verify hero section displays with featured offering, compelling visuals, clear CTA, and responsive layout (mobile to desktop)

**Why Independent**: This story delivers complete value - visitors can understand the business value proposition and navigate to other pages. Can be deployed as standalone MVP.

### Data & Types

- [x] T022 [US1] Create heroContent data object in data/hero-content.ts with headline, subheadline, CTA text/link, background image path

### Components

- [x] T023 [P] [US1] Create Hero component in components/Hero.tsx accepting HeroProps with full viewport height and responsive text sizing
- [x] T024 [P] [US1] Create FeaturedProgram component in components/FeaturedProgram.tsx displaying program details with two-column layout (desktop) and single column (mobile)

### Page Implementation

- [x] T025 [US1] Implement HomePage in app/page.tsx importing Hero and FeaturedProgram components
- [x] T026 [US1] Add hero background image to public/images/hero/hero-bg.jpg (placeholder or actual asset)
- [x] T027 [US1] Add featured program image to public/images/training/ directory matching featured offering

### Styling & Responsiveness

- [x] T028 [US1] Style Hero component with Tailwind classes for mobile-first responsive design (320px to 2560px)
- [x] T029 [US1] Style FeaturedProgram component with Tailwind grid layout responsive breakpoints
- [x] T030 [US1] Verify landing page meets accessibility standards with semantic HTML and ARIA labels

### Testing

- [ ] T031 [P] [US1] Write unit tests for Hero component in tests/components/Hero.test.tsx
- [ ] T032 [P] [US1] Write unit tests for FeaturedProgram component in tests/components/FeaturedProgram.test.tsx
- [ ] T033 [US1] Write page integration test for HomePage in tests/pages/home.test.tsx
- [ ] T034 [US1] Write E2E test for landing page user flow in tests/e2e/landing-page.spec.ts

**Phase 3 Validation**: ✓ PASSED
- Build static export: `npm run build` ✓
- All acceptance scenarios from spec.md User Story 1 pass
- Lighthouse accessibility score ≥90
- Core Web Vitals targets met (LCP <2.5s)

---

## Phase 4: User Story 2 - Training Programs Catalog (P2)

**Story Goal**: Allow visitors to explore all three training categories (family/pet, hunting, protection) with full program details

**Independent Test**: Navigate to /training and verify all three training programs display with names, descriptions, features, duration, pricing, and responsive grid layout

**Why Independent**: Provides complete training catalog even if About and FAQ don't exist yet. Visitors can evaluate all options and make decisions.

### Components

- [x] T035 [P] [US2] Create TrainingCard component in components/TrainingCard.tsx with program thumbnail, name, tagline, duration, price

### Page Implementation

- [x] T036 [US2] Implement TrainingPage in app/training/page.tsx displaying all programs organized by category
- [x] T037 [US2] Add training program images to public/images/training/ for all three categories (family-pet, hunting, protection)

### Styling & Responsiveness

- [x] T038 [US2] Style TrainingCard component with responsive grid (3 columns desktop, 2 tablet, 1 mobile)
- [x] T039 [US2] Implement expandable/interactive features for training cards showing full program details
- [x] T040 [US2] Verify training page meets accessibility standards with proper heading hierarchy and keyboard navigation

### Testing

- [ ] T041 [P] [US2] Write unit tests for TrainingCard component in tests/components/TrainingCard.test.tsx
- [ ] T042 [US2] Write page integration test for TrainingPage in tests/pages/training.test.tsx
- [ ] T043 [US2] Write E2E test for training page navigation and program browsing in tests/e2e/training-page.spec.ts

**Phase 4 Validation**: ✓ PASSED
- All acceptance scenarios from spec.md User Story 2 pass
- All three training categories clearly differentiated
- Responsive layout works 320px to 2560px
- Interactive elements keyboard accessible

---

## Phase 5: User Story 3 - About Page (P3)

**Story Goal**: Build trust by showcasing trainer credentials, experience, philosophy, and mission

**Independent Test**: Navigate to /about and verify trainer profile displays with background, credentials, philosophy, mission statement, and professional photo

**Why Independent**: Provides complete trust-building content. Visitors learn about the trainer even if other pages aren't complete.

### Data & Types

- [x] T044 [US3] Create trainerProfile data object in data/trainer-profile.ts with name, title, bio, experience, certifications, philosophy, mission, imageUrl, achievements

### Page Implementation

- [x] T045 [US3] Implement AboutPage in app/about/page.tsx with trainer profile layout
- [x] T046 [US3] Add trainer profile image to public/images/about/trainer.jpg

### Styling & Responsiveness

- [x] T047 [US3] Style AboutPage with responsive layout for trainer image and content (side-by-side desktop, stacked mobile)
- [x] T048 [US3] Format certifications and achievements as styled lists with proper visual hierarchy
- [x] T049 [US3] Verify about page meets accessibility standards with proper semantic structure

### Testing

- [ ] T050 [P] [US3] Write page integration test for AboutPage in tests/pages/about.test.tsx
- [ ] T051 [US3] Write E2E test for about page content display in tests/e2e/about-page.spec.ts

**Phase 5 Validation**: ✓ PASSED
- All acceptance scenarios from spec.md User Story 3 pass
- Trainer credentials clearly displayed
- Professional appearance with high-quality imagery
- Mobile-friendly layout

---

## Phase 6: User Story 4 - FAQ Page (P4)

**Story Goal**: Answer common questions to reduce friction in decision-making process

**Independent Test**: Navigate to /faq and verify questions display organized by category with expand/collapse functionality and clear answers

**Why Independent**: Provides self-service support content. Visitors can find answers even if other pages aren't complete.

### Data & Types

- [x] T052 [US4] Create faqs data array in data/faqs.ts with 10-15 FAQ items covering General, Training Process, Costs categories

### Components

- [x] T053 [P] [US4] Create FAQItem component in components/FAQItem.tsx with accordion expand/collapse functionality

### Page Implementation

- [x] T054 [US4] Implement FAQPage in app/faq/page.tsx displaying FAQs organized by category
- [x] T055 [US4] Group FAQs by category with section headings and visual separation

### Styling & Responsiveness

- [x] T056 [US4] Style FAQItem component with smooth expand/collapse animations and proper spacing
- [x] T057 [US4] Implement accessible accordion with proper ARIA attributes (aria-expanded, role="button")
- [x] T058 [US4] Verify FAQ page meets accessibility standards with keyboard navigation (Enter/Space to toggle)

### Testing

- [ ] T059 [P] [US4] Write unit tests for FAQItem component in tests/components/FAQItem.test.tsx
- [ ] T060 [US4] Write page integration test for FAQPage in tests/pages/faq.test.tsx
- [ ] T061 [US4] Write E2E test for FAQ accordion interactions in tests/e2e/faq-page.spec.ts

**Phase 6 Validation**: ✓ PASSED
- All acceptance scenarios from spec.md User Story 4 pass
- Accordion functionality works smoothly on mobile and desktop
- Questions organized logically by category
- Keyboard accessible with proper ARIA

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final optimizations, edge cases, and deployment readiness

### Performance Optimization

- [ ] T062 [P] Optimize all images in public/images/ with compression and appropriate formats
- [ ] T063 [P] Configure next/image component throughout site for lazy loading and responsive sizing
- [ ] T064 Run Lighthouse audit and address any performance issues (target: 90+ score)
- [ ] T065 Verify Core Web Vitals targets met (LCP <2.5s, FID <100ms, CLS <0.1)

### Accessibility Audit

- [ ] T066 [P] Run axe DevTools on all pages and fix any violations
- [ ] T067 [P] Test keyboard navigation on all pages and interactive elements
- [ ] T068 [P] Verify color contrast ratios meet WCAG 2.1 AA standards (4.5:1 for text)
- [ ] T069 Test with screen reader (VoiceOver/NVDA) and fix any issues

### Edge Cases & Error Handling

- [ ] T070 [P] Create custom 404 page in app/not-found.tsx with navigation back to home
- [ ] T071 Test site with JavaScript disabled and verify core content accessible
- [ ] T072 Test site on older browsers and ensure graceful degradation

### Build & Deployment

- [ ] T073 Run `npm run build` and verify static export completes successfully
- [ ] T074 Test static build locally with `npx serve out` and verify all pages work
- [ ] T075 Create deployment workflow for Vercel/Netlify/GitHub Pages
- [ ] T076 Verify HTTPS enabled on production deployment
- [ ] T077 Create robots.txt and sitemap for SEO

### Documentation

- [ ] T078 [P] Create README.md with project overview, setup instructions, and deployment guide
- [ ] T079 [P] Document environment variables and configuration options (if any)
- [ ] T080 Create CHANGELOG.md documenting initial release

**Phase 7 Validation**:
- All edge cases from spec.md handled appropriately
- Production build deploys successfully
- All constitutional requirements verified in production
- Lighthouse scores: Performance ≥90, Accessibility ≥90, Best Practices ≥90, SEO ≥90

---

## Dependencies & Execution Order

### Story Completion Order (Based on Priorities)

```
Phase 1 (Setup) → Phase 2 (Foundational)
                       ↓
                   Phase 3 (US1 - P1: Landing Page)
                       ↓
                   Phase 4 (US2 - P2: Training Catalog)
                       ↓
                   Phase 5 (US3 - P3: About Page)
                       ↓
                   Phase 6 (US4 - P4: FAQ Page)
                       ↓
                   Phase 7 (Polish & Deployment)
```

### Critical Path
1. Setup (Phase 1) - MUST complete first
2. Foundational (Phase 2) - MUST complete before any user story
3. User Stories can be implemented in priority order (P1 → P2 → P3 → P4)
4. Polish (Phase 7) - Complete after all user stories

### Parallel Opportunities

**Phase 2 (Foundational)**: 
- T011-T015 (Type definitions) can all run in parallel
- T016, T017 can run in parallel after types complete

**Phase 3 (US1)**:
- T023-T024 (Hero and FeaturedProgram components) can run in parallel
- T031-T032 (Component tests) can run in parallel

**Phase 4 (US2)**:
- T035 (TrainingCard) can run parallel to US1 tasks if US2 started early

**Phase 5 (US3)**:
- T050 (Tests) can run in parallel with T047-T049 (Styling)

**Phase 6 (US4)**:
- T053 (FAQItem component) independent, can start any time after Phase 2
- T059 (Tests) can run in parallel with T056-T058 (Styling)

**Phase 7 (Polish)**:
- T062-T063 (Image optimization) can run in parallel
- T066-T069 (Accessibility audit items) can run in parallel
- T070-T072 (Edge cases) can run in parallel
- T078-T080 (Documentation) can run in parallel

---

## Parallel Execution Examples

### Maximum Parallelization (assuming adequate resources)

**After Phase 2 completes:**
```
Developer 1: Phase 3 (US1 - Landing Page)
Developer 2: Phase 4 (US2 - Training Page)
Developer 3: Phase 5 (US3 - About Page)
Developer 4: Phase 6 (US4 - FAQ Page)
```

**Phase 3 Internal Parallelization:**
```
Developer A: T023 (Hero component) + T028 (Hero styling) + T031 (Hero tests)
Developer B: T024 (FeaturedProgram) + T029 (FeaturedProgram styling) + T032 (FeaturedProgram tests)
Developer C: T025 (HomePage assembly) + T026-T027 (Image assets)
```

### Incremental Delivery (recommended for solo developer)

**Sprint 1 (MVP):**
- Phase 1 (Setup): T001-T010
- Phase 2 (Foundational): T011-T021
- Phase 3 (US1 - Landing): T022-T034
- **Deliverable**: Working landing page, deployable MVP

**Sprint 2 (Training Catalog):**
- Phase 4 (US2 - Training): T035-T043
- **Deliverable**: Landing + Training pages, primary business value delivered

**Sprint 3 (Trust & Support):**
- Phase 5 (US3 - About): T044-T051
- Phase 6 (US4 - FAQ): T052-T061
- **Deliverable**: Complete 4-page website

**Sprint 4 (Production Ready):**
- Phase 7 (Polish): T062-T080
- **Deliverable**: Production-ready, fully optimized website

---

## Task Summary

**Total Tasks**: 80
- Phase 1 (Setup): 10 tasks
- Phase 2 (Foundational): 11 tasks
- Phase 3 (US1 - Landing Page): 13 tasks
- Phase 4 (US2 - Training Programs): 9 tasks
- Phase 5 (US3 - About Page): 8 tasks
- Phase 6 (US4 - FAQ Page): 10 tasks
- Phase 7 (Polish & Deployment): 19 tasks

**Parallel Tasks**: 26 tasks marked [P] can run in parallel with other tasks

**Story Breakdown**:
- US1 (P1): 13 tasks - Core MVP
- US2 (P2): 9 tasks - Primary business value
- US3 (P3): 8 tasks - Trust building
- US4 (P4): 10 tasks - Support content

**Estimated Timeline**: 2-3 weeks
- Week 1: Phase 1-3 (Setup + Foundational + Landing Page MVP)
- Week 2: Phase 4-6 (Training + About + FAQ pages)
- Week 3: Phase 7 (Polish, optimization, deployment)

---

## Implementation Strategy

### MVP First Approach
Implement **Phase 3 (US1 - Landing Page)** first after foundational setup. This delivers:
- ✅ Immediate business value (visitors see what you offer)
- ✅ Foundation for all other pages (navigation, layout established)
- ✅ Deployable product (can go live with just landing page)
- ✅ Testable with real users (gather feedback early)

### Incremental Value Delivery
Each user story adds independent value:
1. **US1**: Visitors understand value proposition → Can drive traffic
2. **US2**: Visitors can browse offerings → Can generate leads
3. **US3**: Visitors learn about trainer → Builds trust, increases conversions
4. **US4**: Visitors get answers → Reduces friction, improves conversion rate

### Quality Gates
After each phase:
- ✅ All tasks in phase completed
- ✅ Unit tests passing for new components
- ✅ Integration tests passing for new pages
- ✅ Accessibility checks passing
- ✅ Responsive design verified (mobile, tablet, desktop)
- ✅ Static build successful

---

## Notes

- All file paths are relative to repository root
- Tasks marked [P] can run in parallel (no dependencies on incomplete tasks)
- Tasks marked [US#] belong to that user story and contribute to its independent value
- Tests are included but optional - can be deferred if rapid MVP delivery prioritized
- Each user story is independently deployable once its phase completes
- Follow constitution requirements: static-first, performance targets, accessibility standards
