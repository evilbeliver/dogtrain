import Hero from '@/components/Hero';
import FeaturedProgram from '@/components/FeaturedProgram';
import { heroContent } from '@/data/hero-content';
import { featuredProgram } from '@/data/featured-offering';

export default function HomePage() {
  return (
    <main>
      <Hero {...heroContent} />
      <FeaturedProgram program={featuredProgram} />
    </main>
  );
}
