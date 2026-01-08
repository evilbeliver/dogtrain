import { trainerProfile } from '@/data/trainer-profile';

export default function AboutPage() {
  return (
    <main className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Our Trainer
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the expert behind DogTrain's success
          </p>
        </div>

        {/* Trainer Profile */}
        <div className="max-w-5xl mx-auto">
          {/* Profile Header */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12">
            <div className="md:flex">
              {/* Image */}
              <div className="md:w-2/5 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center p-12">
                <div className="text-center">
                  <div className="w-48 h-48 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-24 h-24 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="md:w-3/5 p-8 md:p-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {trainerProfile.name}
                </h2>
                <p className="text-xl text-primary-600 mb-4 font-semibold">
                  {trainerProfile.title}
                </p>
                <p className="text-gray-600 mb-6">
                  {trainerProfile.experience}
                </p>
                
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Certifications:</h3>
                  <ul className="space-y-2">
                    {trainerProfile.certifications.map((cert, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Biography */}
          <section className="mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Biography</h3>
              <div className="prose prose-lg max-w-none text-gray-600 space-y-4">
                {trainerProfile.bio.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>

          {/* Philosophy */}
          <section className="mb-12">
            <div className="bg-primary-50 rounded-2xl p-8 md:p-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Training Philosophy</h3>
              <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                {trainerProfile.philosophy.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>

          {/* Mission */}
          <section className="mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto italic">
                "{trainerProfile.mission}"
              </p>
            </div>
          </section>

          {/* Achievements */}
          {trainerProfile.achievements && trainerProfile.achievements.length > 0 && (
            <section>
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white rounded-2xl p-8 md:p-12">
                <h3 className="text-2xl font-bold mb-6 text-center">Notable Achievements</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {trainerProfile.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-start">
                      <svg className="w-6 h-6 text-primary-200 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-lg">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
