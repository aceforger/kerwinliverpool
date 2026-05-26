import { authorInfo } from '../data'

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0d1f3a]">
      {/* Rising line divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#d4a853]/40 to-transparent mb-16"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-16 items-start">
          {/* Left - Profile */}
          <div className="md:col-span-5">
            <p className="text-[#d4a853] text-sm tracking-[0.2em] uppercase font-semibold mb-4">About</p>
            <h2 className="text-5xl font-bold text-white leading-tight mb-8">
              {authorInfo.name}
            </h2>

            {/* Profile Image */}
            <div className="relative max-w-sm">
              <div className="aspect-square border-2 border-[#d4a853]/30 overflow-hidden">
                <img
                  src="/images/profile.png"
                  alt={authorInfo.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.classList.add('bg-gradient-to-br', 'from-[#1a2a4a]', 'to-[#0d1f3a]', 'flex', 'items-center', 'justify-center')
                    e.target.parentElement.innerHTML = `
                      <div class="text-center p-12">
                        <svg class="w-20 h-20 text-[#d4a853]/40 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/>
                        </svg>
                        <p class="text-white font-bold">${authorInfo.name}</p>
                        <p class="text-[#d4a853]/60 text-sm mt-1">Author Photo</p>
                      </div>
                    `
                  }}
                />
              </div>

              {/* Info under image */}
              <div className="mt-4">
                <p className="text-[#d4a853] text-sm">{authorInfo.credentials}</p>
                <p className="text-gray-400 text-sm mt-1">{authorInfo.location}</p>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="md:col-span-7 space-y-8">
            {/* Bio */}
            <p className="text-gray-300 text-lg leading-relaxed">
              {authorInfo.bio}
            </p>

            {/* Roles */}
            <div className="grid sm:grid-cols-3 gap-4">
              {authorInfo.roles.map((role, index) => (
                <div key={index} className="bg-white/5 border border-[#d4a853]/20 p-4 text-center">
                  <svg className="w-5 h-5 text-[#d4a853] mx-auto mb-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3 9h9l-7 5.5 3 9L12 20l-8 5.5 3-9L0 11h9l3-9z"/>
                  </svg>
                  <p className="text-white text-sm font-medium">{role}</p>
                </div>
              ))}
            </div>

            {/* Philosophy */}
            <div className="border-l-4 border-[#d4a853] pl-6 py-2">
              <p className="text-[#d4a853] text-sm uppercase tracking-wider mb-2">Life Philosophy</p>
              <p className="text-white text-xl italic font-light">
                "{authorInfo.philosophy}"
              </p>
            </div>

            <a
              href={`mailto:${authorInfo.email}`}
              className="inline-block px-8 py-4 bg-[#d4a853] text-[#0a1628] font-bold hover:bg-[#c49a3c] transition-all shadow-lg shadow-[#d4a853]/20"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-[#d4a853]/40 to-transparent mt-16"></div>
    </section>
  )
}