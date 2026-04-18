import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex items-center">
              <h2 className="text-xl font-semibold text-green-800">Yoga for Beginners</h2>
            </Link>
          </div>
          <div className="hidden md:flex md:items-center md:space-x-6">
            <Link href="/" className="text-gray-600 hover:text-green-800 transition-colors">
              Home
            </Link>
            <Link href="/blog" className="text-gray-600 hover:text-green-800 transition-colors">
              Blog
            </Link>
            <Link href="/download" className="text-gray-600 hover:text-green-800 transition-colors">
              Download
            </Link>
          </div>
          <div className="md:hidden">
            <button className="text-gray-600 hover:text-green-800 transition-colors" aria-label="Open menu">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
