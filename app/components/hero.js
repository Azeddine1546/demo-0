import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-green-50 py-20">
      <div className="absolute inset-0 -z-10">
        <div className="bg-green-100 opacity-50"></div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Yoga for Beginners Ebook
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Your complete guide to starting a yoga practice. Learn basic poses, breathing techniques, and how to build a daily routine that transforms your body and mind.
        </p>
        <Link href="/download" className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-lg transition-colors transform hover:scale-105">
          Download Your Free Copy
        </Link>
        <p className="mt-6 text-sm text-gray-500">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
