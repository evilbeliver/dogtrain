import TrainingCard from '@/components/TrainingCard';
import { trainingPrograms } from '@/data/training-programs';

export default function TrainingPage() {
  const familyPetPrograms = trainingPrograms.filter(p => p.category === 'family-pet');
  const huntingPrograms = trainingPrograms.filter(p => p.category === 'hunting');
  const protectionPrograms = trainingPrograms.filter(p => p.category === 'protection');

  return (
    <main className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Training Programs
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect program for your dog. Whether you're training a family companion, 
            hunting partner, or protection dog, we have expert programs tailored to your needs.
          </p>
        </div>

        {/* Family/Pet Dogs */}
        <section className="mb-16">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Family & Pet Dogs</h2>
            <p className="text-gray-600">Perfect for family companions and household pets</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {familyPetPrograms.map(program => (
              <TrainingCard key={program.id} program={program} />
            ))}
          </div>
        </section>

        {/* Hunting Dogs */}
        <section className="mb-16">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Hunting Dogs</h2>
            <p className="text-gray-600">Specialized training for hunting and field work</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {huntingPrograms.map(program => (
              <TrainingCard key={program.id} program={program} />
            ))}
          </div>
        </section>

        {/* Protection Dogs */}
        <section className="mb-16">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Protection Dogs</h2>
            <p className="text-gray-600">Professional protection and security training</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {protectionPrograms.map(program => (
              <TrainingCard key={program.id} program={program} />
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <div className="bg-primary-50 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Not Sure Which Program is Right?
          </h2>
          <p className="text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
            Contact us for a free consultation to discuss your dog's needs and find the perfect training program.
          </p>
          <a
            href="mailto:info@dogtrain.com"
            className="inline-block bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Schedule a Consultation
          </a>
        </div>
      </div>
    </main>
  );
}
