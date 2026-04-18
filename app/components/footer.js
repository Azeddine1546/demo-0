import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Yoga for Beginners</h3>
            <p className="text-gray-400">
              Your complete guide to starting a yoga practice. Download our free ebook and begin your journey to wellness.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Pages</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/download" className="hover:text-white transition-colors">
                  Download
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Yoga Poses
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Breathing Techniques
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Meditation Guide
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Stay Connected</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.675 0h-20.35C1.402 0 0 1.402 0 3.135v17.73C0 22.598 1.402 24 3.135 24h4.702V12.84h-3.474v-3.76h3.474V9.273c0-2.762 1.847-4.157 4.157-4.157h3.474v3.76h-3.128c-1.372 0-1.644.985-1.644 1.736v2.94h3.584l-.468 3.76h-3.116V24h4.891c1.733 0 3.135-1.402 3.135-3.135V3.135C25.81 1.402 24.408 0 22.675 0z" />
                </svg>
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 2.556a9.83 9.83 0 01-2.828.775A4.932 4.932 0 0023.338 2a9.864 9.864 0 01-3.129.876A4.916 4.916 0 0020.75 2.78a9.913 9.913 0 01-3.12-1.75 4.93 4.93 0 00-1.54 2.426A9.85 9.85 0 0113.714 4.36a9.91 9.91 0 00-3.002 1.22 4.941 4.941 0 001.12 2.444A9.886 9.886 0 017.117 8.05a4.932 4.932 0 001.44 2.383A9.875 9.875 0 013.28 9.6v.05a4.903 4.903 0 003.919 4.824A9.862 9.862 0 011.5 14.247c0 .241 0 .482 0 .722a4.913 4.913 0 003.898 4.822A9.868 9.868 0 011 19.557c-.192.04-.383.076-.575.114A4.91 4.91 0 001.837 22.33a9.88 9.88 0 01-3.048.573v.06a4.913 4.913 0 004.79 4.812A9.875 9.875 0 01-.096 22.39c-.609-.155-1.186-.47-1.658-.887l.12-.407a4.91 4.91 0 004.812-3.749 9.81 9.81 0 01-1.54-.215c-.377 0-.73-.083-1.077-.237l.05-.247a4.914 4.914 0 004.79-3.419 9.853 9.853 0 01-1.541.22-.383.08-.756.118-1.129.118-.276 0-.542-.087-.966-.356l-.105-.247a4.913 4.913 0 001.333-2.417 9.834 9.834 0 012.016-.643z" />
                </svg>
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.954 4.569a9.83 9.83 0 00-2.84.775A4.926 4.926 0 0122.306 3.002A9.876 9.876 0 0020.277 4.774a4.922 4.922 0 01-2.13-1.285c-.94 0-1.766.547-2.18 1.364a4.904 4.904 0 01-2.13-.645v.06a4.923 4.923 0 013.922 4.825A9.884 9.884 0 007.293 14.55a9.89 9.89 0 01-4.764-.477c-.954 0-1.738-.548-1.95-1.278a4.914 4.914 0 011.015 3.447A4.903 4.903 0 011.54 19.917a9.903 9.903 0 01-4.912 1.441c-.354-.093-.686-.198-.992-.323a4.916 4.916 0 014.798 3.417 9.874 9.874 0 01-6.112 1.437c-.399 0-.78-.023-1.158-.068a4.902 4.902 0 014.802-3.443 9.877 9.877 0 01-4.912-.835c1.012.223 1.918.46 2.705.678a9.89 9.89 0 01-4.823 1.75c-.416-.131-.804-.322-1.116-.577a4.91 4.91 0 014.829-2.092 9.82 9.82 0 01-5.615-.287a9.812 9.812 0 005.327-2.352c.186.012.371.024.552.036a9.753 9.753 0 006.376-3.288c-.303.166-.578.34-.826.512A9.845 9.845 0 019.58 13.81a4.918 4.918 0 004.799-3.118 9.839 9.839 0 01-2.447 2.358z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 mt-8 border-t border-gray-800 text-center text-sm">
          &copy; {new Date().getFullYear()} Yoga for Beginners. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
