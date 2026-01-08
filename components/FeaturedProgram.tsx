import Link from 'next/link';
import { TrainingProgram } from '@/types';

interface FeaturedProgramProps {
  program: TrainingProgram;
}

export default function FeaturedProgram({ program }: FeaturedProgramProps) {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Program
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start your dog training journey with our most popular program
          </p>
        </div>

        <article className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Image */}
            <div className="bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center p-12 md:p-16">
              <div className="text-center">
                <div className="w-32 h-32 md:w-40 md:h-40 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-16 h-16 md:w-20 md:h-20 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <p className="text-primary-700 font-semibold text-lg">{program.category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 md:p-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">
                {program.name}
              </h3>
              <p className="text-xl text-primary-600 mb-4 font-semibold">
                {program.tagline}
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {program.description}
              </p>
              
              <div className="flex gap-6 mb-6 text-sm">
                <div>
                  <span className="text-gray-500 block">Duration</span>
                  <span className="font-semibold text-gray-900">{program.duration}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Investment</span>
                  <span className="font-semibold text-gray-900">{program.price}</span>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-semibold text-gray-900 mb-3">What You'll Learn:</h4>
                <ul className="space-y-2">
                  {program.features.slice(0, 4).map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/training"
                className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                View All Training Programs
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
