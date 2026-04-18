export default function AboutEbook() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          About This Ebook
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">What's Inside</h3>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-start">
                <svg className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zm-1 4a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                <span className="ml-3">Introduction to yoga philosophy and benefits</span>
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zm-1 4a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                <span className="ml-3">Detailed breakdown of 30+ essential poses</span>
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zm-1 4a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                <span className="ml-3">Breathing exercises and meditation techniques</span>
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zm-1 4a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                <span className="ml-3">Tips for creating a sustainable daily practice</span>
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zm-1 4a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                <span className="ml-3">Modifications for different body types and abilities</span>
              </li>
            </ul>
          </div>
          <div className="hidden md:block">
            {/* Placeholder for ebook cover image */}
            <div className="aspect-w-2 aspect-h-3 bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 text-xl">Ebook Cover</span>
            </div>
          </div>
        </div>
        <div className="mt-12">
          <p className="text-gray-600 mb-6">
            This comprehensive guide is perfect for absolute beginners who want to start their yoga journey with confidence. 
            Each chapter builds upon the last, ensuring you develop a strong foundation in both the physical and mental aspects of yoga.
          </p>
          <p className="text-gray-600">
            Whether you're looking to reduce stress, improve flexibility, or cultivate mindfulness, this ebook provides the tools and knowledge you need to succeed.
          </p>
        </div>
      </div>
    </section>
  );
}
