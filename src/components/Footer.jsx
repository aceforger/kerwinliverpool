import { authorInfo, navLinks } from '../data'

export default function Footer() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="bg-[#060f1e] text-white">
      {/* Launch Portal Banner */}
      <div className="bg-[#040b18] border-b border-[#d4a853]/10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-white mb-1">Ready to Publish?</h3>
              <p className="text-gray-400 text-sm">Access the go-live portal for your book</p>
            </div>
            <a
              href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-[#0a1628] font-bold text-lg hover:from-yellow-300 hover:via-yellow-200 hover:to-yellow-400 transition-all shadow-lg shadow-yellow-500/20 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                Launch & Go-Live Portal
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-6 h-6 text-[#d4a853]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3 9h9l-7 5.5 3 9L12 20l-8 5.5 3-9L0 11h9l3-9z"/>
              </svg>
              <p className="text-xl font-bold">{authorInfo.name}</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {authorInfo.credentials} — Author of "The Rise from Poverty to Prosperity"
            </p>
            <p className="text-[#d4a853]/60 text-xs mt-4 italic">
              "{authorInfo.philosophy}"
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="text-gray-400 hover:text-[#d4a853] transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="text-[#d4a853]/40 group-hover:text-[#d4a853] transition-colors text-xs">✦</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Contact</h4>
            <a
              href={`mailto:${authorInfo.email}`}
              className="text-gray-400 hover:text-[#d4a853] transition-colors text-sm flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              {authorInfo.email}
            </a>
            <p className="text-gray-500 text-xs mt-4">
              {authorInfo.location}
            </p>
          </div>
        </div>

        <div className="border-t border-[#d4a853]/10 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} {authorInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}