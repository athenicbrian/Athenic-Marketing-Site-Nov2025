import ContactForm from '@/components/forms/ContactForm'

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="mx-auto max-w-4xl px-6 py-24 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          Contact Us
        </h1>
        <p className="text-xl text-gray-400 mb-4">
          Reach out to us for questions, support, or partnership inquiries.
        </p>
        <p className="text-lg text-gray-500 mb-8">
          Email us at{' '}
          <a href="mailto:contact@athenic.xyz" className="text-primary-400 hover:text-primary-300 transition-colors">
            contact@athenic.xyz
          </a>
          {' '}or use the form below.
        </p>
        <div className="mt-12">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}

