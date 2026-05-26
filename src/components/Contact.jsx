import { contactInfo, authorInfo } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0d1f3a]">
      {/* Rising line divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#d4a853]/40 to-transparent mb-16"></div>

      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-[#d4a853] text-sm tracking-[0.2em] uppercase font-semibold mb-4">Contact</p>
        <h2 className="text-5xl font-bold text-white mb-6">
          Get the Book
        </h2>
        <p className="text-gray-400 text-lg mb-12 max-w-lg mx-auto">
          Ready to be inspired? Contact {authorInfo.firstName} directly for book orders, speaking engagements, or to share your story.
        </p>

        <div className="bg-white/5 border border-[#d4a853]/20 p-10 inline-block shadow-xl">
          <svg className="w-12 h-12 text-[#d4a853] mx-auto mb-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3 9h9l-7 5.5 3 9L12 20l-8 5.5 3-9L0 11h9l3-9z"/>
          </svg>

          <a
            href={`mailto:${contactInfo.email}`}
            className="inline-flex items-center gap-3 px-10 py-5 bg-[#d4a853] text-[#0a1628] font-bold hover:bg-[#c49a3c] transition-all shadow-lg shadow-[#d4a853]/20 text-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            {contactInfo.email}
          </a>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-[#d4a853]/40 to-transparent mt-16"></div>
    </section>
  )
}