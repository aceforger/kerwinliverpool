import { book } from '../data'

export default function BookDetail() {
  return (
    <section id="book" className="py-24 bg-[#0a1628]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-16 items-center">
          {/* Book Cover */}
          <div className="md:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-4 bg-[#d4a853]/10 rounded-lg blur-xl"></div>
              <div className="relative bg-white/5 backdrop-blur-sm shadow-2xl border border-[#d4a853]/20 overflow-hidden">
                <div className="aspect-[3/4]">
                  <img
                    src={book.coverImage}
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
                        </div>
                      `
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Book Details */}
          <div className="md:col-span-7">
            <p className="text-[#d4a853] text-sm tracking-[0.2em] uppercase font-semibold mb-4">The Book</p>
            <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
              {book.title}
            </h2>
            <div className="w-16 h-1 bg-[#d4a853] mb-8"></div>

            <p className="text-gray-300 leading-relaxed text-lg mb-8">
              {book.description}
            </p>

            {/* Key themes */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-white/5 border border-[#d4a853]/20 p-4">
                <p className="text-[#d4a853] font-semibold text-sm">📖 Genre</p>
                <p className="text-gray-300">Inspirational Biography</p>
              </div>
              <div className="bg-white/5 border border-[#d4a853]/20 p-4">
                <p className="text-[#d4a853] font-semibold text-sm">🎯 Theme</p>
                <p className="text-gray-300">Rising Above Adversity</p>
              </div>
              <div className="bg-white/5 border border-[#d4a853]/20 p-4">
                <p className="text-[#d4a853] font-semibold text-sm">👤 Author</p>
                <p className="text-gray-300">Kerwin Liverpool</p>
              </div>
              <div className="bg-white/5 border border-[#d4a853]/20 p-4">
                <p className="text-[#d4a853] font-semibold text-sm">📍 Setting</p>
                <p className="text-gray-300">Toronto, Canada</p>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-block px-8 py-4 bg-[#d4a853] text-[#0a1628] font-bold hover:bg-[#c49a3c] transition-all shadow-lg shadow-[#d4a853]/20"
            >
              Order This Book
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}