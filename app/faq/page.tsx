import FAQItem from '@/components/FAQItem';
import { faqs } from '@/data/faqs';

export default function FAQPage() {
  const generalFaqs = faqs.filter(faq => faq.category === 'general');
  const trainingProcessFaqs = faqs.filter(faq => faq.category === 'training-process');
  const costsFaqs = faqs.filter(faq => faq.category === 'costs');

  return (
    <main className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about our training programs, process, and pricing.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* General Questions */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">General Questions</h2>
            <div className="space-y-4">
              {generalFaqs.map(faq => (
                <FAQItem key={faq.id} item={faq} />
              ))}
            </div>
          </section>

          {/* Training Process */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Training Process</h2>
            <div className="space-y-4">
              {trainingProcessFaqs.map(faq => (
                <FAQItem key={faq.id} item={faq} />
              ))}
            </div>
          </section>

          {/* Costs & Pricing */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Costs & Pricing</h2>
            <div className="space-y-4">
              {costsFaqs.map(faq => (
                <FAQItem key={faq.id} item={faq} />
              ))}
            </div>
          </section>

          {/* Contact CTA */}
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white rounded-2xl p-8 md:p-12 text-center mt-16">
            <h2 className="text-3xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-xl mb-6 opacity-90">
              We're here to help! Contact us for personalized answers to your specific questions.
            </p>
            <a
              href="mailto:info@dogtrain.com"
              className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
