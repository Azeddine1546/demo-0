import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Ready to Start Your Yoga Journey?
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Join thousands of beginners who have transformed their lives with our free yoga ebook.
        </p>
        <Link href="/download" className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-lg transition-colors transform hover:scale-105">
          Get Your Free Ebook Now
        </Link>
        <p className="mt-6 text-sm text-gray-500">
          Enter your email to receive the download link instantly.
        </p>
      </div>
    </section>
  );
}
