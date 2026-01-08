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
