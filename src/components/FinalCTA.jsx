export default function FinalCTA() {
  return (
    <section className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 py-20 lg:py-28 relative overflow-hidden">
      {/* Floating accents */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-white/15 rounded-full blur-3xl opacity-50 pointer-events-none animate-float-slow"></div>
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-white/10 rounded-full blur-3xl opacity-40 pointer-events-none animate-float"></div>
      
      <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center space-y-8 relative z-10 animate-slide-in-left">
        <h2 className="text-4xl lg:text-6xl font-black text-white leading-tight drop-shadow-lg animate-bounce-in">
          Ready to try it?
        </h2>
        <p className="text-lg font-bold text-white/95 leading-relaxed drop-shadow-md">
          Start with a free 14-day trial. No credit card required. See why thousands of teams trust Memorae to remember what matters.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-bounce-in">
          <button className="px-8 py-4 bg-white text-transparent bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text font-bold rounded-full hover:scale-110 transition-all shadow-xl text-lg border-4 border-white">
            Start Free Trial
          </button>
          <button className="px-8 py-4 border-4 border-white text-white font-bold rounded-full hover:bg-white/20 transition-all hover:scale-110 duration-300 text-lg backdrop-blur-sm">
            Schedule Demo
          </button>
        </div>
      </div>
    </section>
  )
}
