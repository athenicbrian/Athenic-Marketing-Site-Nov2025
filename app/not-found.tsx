import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 - Page Not Found',
  description: 'The page you are looking for does not exist.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-black text-white">
      <div className="mx-auto max-w-2xl px-6 py-24 lg:px-8 text-center">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-200">
          Page Not Found
        </h2>
        <p className="text-lg text-gray-400 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="rounded-md bg-gradient-to-r from-primary-600 to-accent-600 px-6 py-3 text-base font-semibold text-white hover:from-primary-500 hover:to-accent-500 transition-all duration-200 transform hover:scale-105"
          >
            Go Home
          </Link>
          <Link
            href="/contact"
            className="rounded-md border-2 border-white/20 px-6 py-3 text-base font-semibold text-white hover:border-white/40 hover:bg-white/5 transition-all"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  )
}

