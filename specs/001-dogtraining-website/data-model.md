# Data Model: Dog Training Website

**Feature**: 001-dogtraining-website  
**Date**: 2026-01-08  
**Purpose**: Define content entities and their structure for static site generation

## Entity Definitions

### 1. TrainingProgram

Represents a dog training program offering.

**Fields**:
- `id`: string - Unique identifier (kebab-case, e.g., "family-pet-basics")
- `category`: 'family-pet' | 'hunting' | 'protection' - Training type category
- `name`: string - Display name of program (e.g., "Family Pet Basics")
- `tagline`: string - Short catchy phrase (e.g., "Build a well-behaved companion")
- `description`: string - 2-3 sentence overview of what program offers
- `duration`: string - Time commitment (e.g., "6 weeks", "8 sessions")
- `price`: string - Cost display (e.g., "$599", "Starting at $800")
- `features`: string[] - 5-7 key benefits/outcomes
- `imageUrl`: string - Path to program image (e.g., "/images/training/family-pet.jpg")
- `isFeatured`: boolean - Whether to display on landing page

**Relationships**:
- One program can be featured (isFeatured = true)
- Programs grouped by category for display on training page

**Validation Rules**:
- id must be unique across all programs
- category must be one of three valid values
- name required, 3-50 characters
- features array must have 3-10 items
- Only one program can have isFeatured = true

**State Transitions**: N/A (static content)

**Example**:
```typescript
{
  id: "family-pet-basics",
  category: "family-pet",
  name: "Family Pet Basics",
  tagline: "Build a well-behaved companion",
  description: "Perfect for new dog owners and families. Learn essential commands, house training, and socialization skills to create a happy, well-adjusted family pet.",
  duration: "6 weeks",
  price: "$599",
  features: [
    "Basic obedience commands",
    "House training techniques",
    "Socialization with people and dogs",
    "Leash walking manners",
    "Problem behavior solutions"
  ],
  imageUrl: "/images/training/family-pet.jpg",
  isFeatured: true
}
```

---

### 2. FAQItem

Represents a frequently asked question with its answer.

**Fields**:
- `id`: string - Unique identifier
- `category`: string - Grouping category (e.g., "General", "Training Process", "Costs")
- `question`: string - The question text
- `answer`: string - The answer text (supports basic HTML for formatting)
- `order`: number - Display order within category (lower = higher priority)

**Relationships**:
- FAQs grouped by category for organized display
- Order determines sequence within each category

**Validation Rules**:
- id must be unique
- question required, 10-200 characters
- answer required, 50-1000 characters
- category required
- order must be positive integer

**State Transitions**: N/A (static content)

**Example**:
```typescript
{
  id: "training-duration",
  category: "Training Process",
  question: "How long does training take?",
  answer: "Training duration varies by program. Most programs run 6-8 weeks with weekly sessions. Hunting dog training may take 3-4 months depending on the dog's age and previous experience.",
  order: 1
}
```

---

### 3. TrainerProfile

Represents information about the trainer/business for the About page.

**Fields**:
- `name`: string - Trainer's name
- `title`: string - Professional title (e.g., "Certified Professional Dog Trainer")
- `bio`: string - 3-5 paragraph biography
- `experience`: string - Years of experience description
- `certifications`: string[] - List of credentials and certifications
- `philosophy`: string - 2-3 paragraphs about training approach
- `mission`: string - 1-2 sentences about business mission
- `imageUrl`: string - Path to trainer photo
- `achievements`: string[] - Notable accomplishments (optional)

**Relationships**: Single instance (one trainer profile)

**Validation Rules**:
- name required
- bio required, 200-2000 characters
- certifications array must have at least 1 item

**State Transitions**: N/A (static content)

**Example**:
```typescript
{
  name: "Sarah Mitchell",
  title: "Certified Professional Dog Trainer",
  bio: "With over 15 years of experience...",
  experience: "15+ years training dogs of all breeds and temperaments",
  certifications: [
    "CPDT-KA Certified Professional Dog Trainer",
    "AKC Canine Good Citizen Evaluator",
    "Certified Scent Work Instructor"
  ],
  philosophy: "I believe in positive reinforcement...",
  mission: "Helping dogs and their families build lasting, loving relationships through clear communication and trust.",
  imageUrl: "/images/about/trainer.jpg",
  achievements: [
    "Trained over 500 dogs",
    "Featured in Dog Fancy Magazine"
  ]
}
```

---

### 4. NavigationItem

Represents a navigation menu item.

**Fields**:
- `label`: string - Display text
- `href`: string - Link path (e.g., "/", "/training")
- `order`: number - Display order

**Relationships**: Collection displayed in site header/footer

**Validation Rules**:
- label required
- href must be valid path
- order must be positive integer

**Example**:
```typescript
[
  { label: "Home", href: "/", order: 1 },
  { label: "Training", href: "/training", order: 2 },
  { label: "About", href: "/about", order: 3 },
  { label: "FAQ", href: "/faq", order: 4 }
]
```

---

### 5. HeroContent

Represents hero section content for landing page.

**Fields**:
- `headline`: string - Main headline (e.g., "Transform Your Dog")
- `subheadline`: string - Supporting text
- `ctaText`: string - Call to action button text
- `ctaLink`: string - Where CTA links to
- `backgroundImage`: string - Path to hero background image

**Relationships**: Single instance for landing page

**Validation Rules**:
- headline required, 5-80 characters
- subheadline required, 20-200 characters
- ctaText required

**Example**:
```typescript
{
  headline: "Transform Your Dog Into the Perfect Companion",
  subheadline: "Professional training programs for family pets, hunting dogs, and protection dogs. Expert guidance, proven results.",
  ctaText: "Explore Training Programs",
  ctaLink: "/training",
  backgroundImage: "/images/hero/hero-bg.jpg"
}
```

---

## Data Relationships Diagram

```
HeroContent (1)
    ↓
    references → TrainingProgram (featured)

TrainingProgram (*)
    - grouped by category
    - one can be featured
    
FAQItem (*)
    - grouped by category
    - ordered within category

TrainerProfile (1)
    - singleton

NavigationItem (4)
    - ordered collection
```

---

## Data Storage Strategy

All entities stored as TypeScript constants in `/data` directory:

```
data/
├── training-programs.ts    # trainingPrograms: TrainingProgram[]
├── featured-offering.ts    # featuredProgram: TrainingProgram
├── faqs.ts                 # faqs: FAQItem[]
├── trainer-profile.ts      # trainerProfile: TrainerProfile
├── hero-content.ts         # heroContent: HeroContent
└── navigation.ts           # navigationItems: NavigationItem[]
```

**Rationale**:
- Type-safe at compile time
- Easy to maintain and update
- Can be imported directly into components
- IDE autocomplete support
- Can be validated at build time

---

## Content Requirements Summary

Minimum content needed for complete site:

- **Training Programs**: 3 (one per category: family/pet, hunting, protection)
- **Featured Offering**: 1 (from the 3 programs above)
- **FAQ Items**: 10-15 covering common questions
- **Trainer Profile**: 1 complete profile
- **Hero Content**: 1 landing page hero
- **Navigation Items**: 4 (Home, Training, About, FAQ)

**Total Mocked Data Points**: ~25-30 content items
