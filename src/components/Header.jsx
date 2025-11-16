import { useState, useEffect } from 'react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
      // Always close mobile menu when scrolling
      if (isOpen && window.scrollY > 0) {
        setIsOpen(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isOpen])

  const navLinks = [
    { id: 'features', label: 'Features' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'faq', label: 'FAQ' }
  ]

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 shadow-2xl backdrop-blur-md' 
        : 'bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400'
    } border-b-4 border-white/40`}>
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 py-3 lg:py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 flex-shrink-0 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-white via-blue-100 to-purple-100 flex items-center justify-center shadow-lg group-hover:shadow-xl transform group-hover:scale-110 transition-all duration-300 border-2 border-white">
            <span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">M</span>
          </div>
          <div className="hidden sm:block">
            <span className="text-xl lg:text-2xl font-black text-white drop-shadow-lg">Memorae</span>
            <p className="text-xs text-white/90 leading-tight font-bold drop-shadow">AI Memory Platform</p>
          </div>
        </a>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm font-bold text-white hover:text-white/80 transition-all duration-300 drop-shadow-md hover:drop-shadow-lg relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-1 bg-white/80 group-hover:w-full transition-all duration-300 rounded-full"></span>
            </a>
          ))}
        </div>

        {/* Desktop CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="px-5 py-2.5 text-sm font-bold text-white/90 hover:text-white transition-all duration-300 drop-shadow-md hover:drop-shadow-lg border-2 border-white/50 rounded-full hover:border-white hover:bg-white/10 backdrop-blur-sm">
            Sign In
          </button>
          <button className="px-7 py-2.5 bg-white text-transparent bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text font-black rounded-full hover:scale-110 transition-all shadow-lg text-sm border-3 border-white hover:shadow-xl duration-300">
            Start Free
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden p-2.5 text-white hover:text-white/80 transition-all duration-300 rounded-xl hover:bg-white/20 backdrop-blur-sm"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t-2 border-white/30 bg-gradient-to-b from-purple-400 via-pink-400 to-blue-400 backdrop-blur-md animate-slide-in-left">
          <div className="px-6 py-6 space-y-2 max-h-96 overflow-y-auto">
            {navLinks.map((link, idx) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setIsOpen(false)}
                className="block text-sm font-bold text-white hover:text-white/80 py-3 px-4 transition-all duration-300 drop-shadow-md hover:drop-shadow-lg bg-white/15 rounded-2xl hover:bg-white/25 backdrop-blur-sm border border-white/30 hover:border-white/60 animate-bounce-in"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                {link.label}
              </a>
            ))}
            <div className="border-t-2 border-white/30 pt-6 space-y-3 mt-6">
              <button className="w-full px-4 py-3 text-sm font-bold text-white hover:text-white/80 transition-all duration-300 bg-white/15 rounded-2xl hover:bg-white/25 backdrop-blur-sm border-2 border-white/40 hover:border-white/80 drop-shadow-md hover:drop-shadow-lg">
                Sign In
              </button>
              <button className="w-full px-4 py-3 bg-white text-transparent bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text font-black rounded-full hover:scale-105 transition-all border-3 border-white shadow-lg hover:shadow-xl text-sm">
                Start Free Trial
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
