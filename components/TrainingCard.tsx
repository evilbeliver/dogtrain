import { TrainingProgram } from '@/types';

interface TrainingCardProps {
  program: TrainingProgram;
  variant?: 'default' | 'featured';
}

export default function TrainingCard({ program, variant = 'default' }: TrainingCardProps) {
  const isFeatured = variant === 'featured' || program.isFeatured;

  return (
    <article 
      className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
        isFeatured ? 'ring-2 ring-primary-500' : ''
      }`}
    >
      {/* Image Placeholder */}
      <div className="bg-gradient-to-br from-primary-100 to-primary-200 h-48 flex items-center justify-center relative">
        {isFeatured && (
          <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Featured
          </div>
        )}
        <div className="text-center">
          <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-2">
            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <span className="text-primary-700 font-semibold text-sm uppercase tracking-wide">
            {program.category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          {program.name}
        </h3>
        <p className="text-primary-600 font-semibold mb-3">
          {program.tagline}
        </p>
        <p className="text-gray-600 mb-4 line-clamp-3">
          {program.description}
        </p>

        {/* Duration and Price */}
        <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
          <div>
            <span className="text-sm text-gray-500 block">Duration</span>
            <span className="font-semibold text-gray-900">{program.duration}</span>
          </div>
          <div className="text-right">
            <span className="text-sm text-gray-500 block">Investment</span>
            <span className="font-semibold text-primary-600 text-lg">{program.price}</span>
          </div>
        </div>

        {/* Features */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-2 text-sm">Key Features:</h4>
          <ul className="space-y-1">
            {program.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-start text-sm">
                <svg className="w-4 h-4 text-primary-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>
          {program.features.length > 3 && (
            <p className="text-sm text-primary-600 mt-2 font-medium">
              +{program.features.length - 3} more features
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
