import Link from 'next/link';

const blogPosts = [
  {
    id: 1,
    title: '10 Essential Yoga Poses for Absolute Beginners',
    slug: '10-essential-yoga-poses-for-beginners',
    excerpt: 'Start your yoga journey with these foundational poses that build strength, flexibility, and confidence.',
    date: '2026-04-15',
    image: '/images/blog1.jpg',
    readTime: '5 min read'
  },
  {
    id: 2,
    title: 'How to Create a Daily Yoga Routine That Sticks',
    slug: 'create-daily-yoga-routine',
    excerpt: 'Learn practical tips for building a sustainable yoga practice that fits into your busy schedule.',
    date: '2026-04-10',
    image: '/images/blog2.jpg',
    readTime: '7 min read'
  },
  {
    id: 3,
    title: 'Breathing Techniques for Stress Relief and Energy',
    slug: 'breathing-techniques-stress-relief',
    excerpt: 'Discover simple pranayama exercises to calm your mind, reduce anxiety, and boost your energy levels.',
    date: '2026-04-05',
    image: '/images/blog3.jpg',
    readTime: '6 min read'
  },
  {
    id: 4,
    title: 'Yoga for Better Sleep: Evening Sequence',
    slug: 'yoga-for-better-sleep',
    excerpt: 'A gentle evening yoga routine to help you unwind and prepare for restful sleep.',
    date: '2026-04-01',
    image: '/images/blog4.jpg',
    readTime: '4 min read'
  }
];

export default function Blog() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Blog & Resources
        </h2>
        <div className="grid gap-8 sm:grid-cols-1 lg:grid-cols-2">
          {blogPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-w-4 aspect-h-3">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <time className="text-sm text-gray-500 mb-3">
                    {new Date(post.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </time>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2 hover:text-green-600 transition-colors group-hover:text-green-600">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a href="#" className="text-green-600 hover:text-green-700 font-medium transition-colors">
            View All Posts →
          </a>
        </div>
      </div>
    </section>
  );
}
