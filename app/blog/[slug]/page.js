import { notFound } from 'next/navigation';
import Link from 'next/link';

export default function BlogPost({ params }) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Blog Post Title
        </h1>
        <p className="text-gray-600 mb-4">
          April 18, 2026 · 5 min read
        </p>
        <div className="aspect-w-16 aspect-h-9 mb-8">
          <img
            src="/images/blog1.jpg"
            alt="Blog Post"
            className="object-cover w-full h-full rounded-lg"
          />
        </div>
        <p className="text-gray-700 mb-6">
          This is a sample blog post content. In a real implementation, this would be pulled from a CMS or markdown file.
        </p>
        <p className="text-gray-700">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="mt-12 flex justify-between items-center pt-8 border-t border-gray-200">
          <Link href="/blog" className="text-green-600 hover:text-green-700 transition-colors">
            ← Back to Blog
          </Link>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10l8 8m0-8l-8 8M12 12.042V17m0-4.958l2.858-2.858a2 2 0 10-2.828-2.828l-8.485 8.485V12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export const generateMetadata = () => {
  return {
    title: 'Blog Post - Yoga for Beginners Ebook',
    description: 'Read our latest blog post about yoga for beginners.',
    openGraph: {
      title: 'Blog Post - Yoga for Beginners Ebook',
      description: 'Read our latest blog post about yoga for beginners.',
      url: '/blog/sample-post',
      siteName: 'Yoga for Beginners Ebook',
      images: [
        {
          url: '/images/blog1.jpg',
          width: 1200,
          height: 630,
          alt: 'Blog Post Image'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Blog Post - Yoga for Beginners Ebook',
      description: 'Read our latest blog post about yoga for beginners.',
      images: ['/images/blog1.jpg']
    }
  };
};
