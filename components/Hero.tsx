import Link from 'next/link';

interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage: string;
}

export default function Hero({
  headline,
  subheadline,
  ctaText,
  ctaLink,
  backgroundImage,
}: HeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white min-h-[80vh] flex items-center">
      {/* Background overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
            {headline}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-8 text-gray-100 text-balance max-w-3xl mx-auto">
            {subheadline}
          </p>
          <Link
            href={ctaLink}
            className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
          >
            {ctaText}
          </Link>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
