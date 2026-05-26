import { authorInfo, book } from '../data'

export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center bg-[#0a1628] relative overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#d4a853]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#d4a853]/5 rounded-full blur-3xl"></div>

      {/* Rising line pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg viewBox="0 0 1440 900" className="w-full h-full">
          <path d="M0 900L240 700L480 800L720 500L960 600L1200 300L1440 400" 
            fill="none" stroke="white" strokeWidth="2" strokeDasharray="8 8"/>
          <path d="M0 850L240 650L480 750L720 450L960 550L1200 250L1440 350" 
            fill="none" stroke="white" strokeWidth="1" strokeDasharray="4 4" opacity="0.5"/>
          <path d="M0 800L240 600L480 700L720 400L960 500L1200 200L1440 300" 
            fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="2 2" opacity="0.3"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 border border-[#d4a853]/30 text-[#d4a853] px-4 py-2 mb-8 text-sm tracking-wider uppercase">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3 9h9l-7 5.5 3 9L12 20l-8 5.5 3-9L0 11h9l3-9z"/>
              </svg>
              Inspirational Biography
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {book.title}
            </h1>

            <div className="w-20 h-1 bg-[#d4a853] mb-8 mx-auto md:mx-0"></div>

            <p className="text-xl text-gray-300 mb-4 font-light italic">
              "A story of struggle, faith, and triumph"
            </p>

            <p className="text-lg text-gray-400 mb-4">
              by {authorInfo.name}, {authorInfo.credentials}
            </p>

            <p className="text-gray-300 leading-relaxed max-w-lg mb-10 text-base">
              {book.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#book"
                onClick={(e) => handleScroll(e, '#book')}
                className="px-8 py-4 bg-[#d4a853] text-[#0a1628] font-bold hover:bg-[#c49a3c] transition-all shadow-lg shadow-[#d4a853]/20 text-center"
              >
                Learn More
              </a>
              <a
                href="#about"
                onClick={(e) => handleScroll(e, '#about')}
                className="px-8 py-4 border-2 border-[#d4a853]/50 text-[#d4a853] font-semibold hover:border-[#d4a853] hover:bg-[#d4a853]/10 transition-all text-center"
              >
                About the Author
              </a>
            </div>
          </div>

          {/* Book Cover */}
          <div className="relative mx-auto max-w-sm">
            <div className="relative animate-rise">
              {/* Glow behind book */}
              <div className="absolute -inset-4 bg-[#d4a853]/20 rounded-lg blur-xl"></div>

              {/* Main book */}
              <div className="relative bg-white/5 backdrop-blur-sm shadow-2xl border border-[#d4a853]/20 overflow-hidden">
                <div className="aspect-[3/4]">
                  <img
                    src="/images/rise.jpg"
                    alt={book.title}
                    className="w-full h-full object-contain p-2"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentElement.classList.add('bg-gradient-to-br', 'from-[#0a1628]', 'to-[#1a2a4a]', 'flex', 'items-center', 'justify-center')
                      e.target.parentElement.innerHTML = `
                        <div class="text-center p-12">
                          <svg class="w-16 h-16 text-[#d4a853]/40 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3 9h9l-7 5.5 3 9L12 20l-8 5.5 3-9L0 11h9l3-9z"/>
                          </svg>
                          <p class="text-white font-bold text-xl">${book.title}</p>
                          <p class="text-[#d4a853] text-sm mt-2">Cover coming soon</p>
                        </div>
                      `
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Rising arrow accent */}
            <div className="absolute -top-6 -right-6 text-[#d4a853]">
              <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3 9h9l-7 5.5 3 9L12 20l-8 5.5 3-9L0 11h9l3-9z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <svg className="w-5 h-5 text-[#d4a853]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}