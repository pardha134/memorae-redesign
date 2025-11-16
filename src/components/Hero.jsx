export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400">
      {/* Animated background orbs */}
      <div className="absolute top-10 right-20 w-72 h-72 bg-white/20 rounded-full blur-3xl animate-float-slow"></div>
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl animate-float-fast"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Top promotional badge */}
            <div className="inline-block animate-bounce-in">
              <div className="bg-white/95 backdrop-blur-sm px-6 py-2.5 rounded-full shadow-xl border-2 border-white/50 hover:shadow-2xl transition-all duration-300">
                <span className="text-xs font-black text-transparent bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text flex items-center gap-2">
                  <span className="text-sm">🎉</span> LIMITED TIME: Get 20% OFF Black Friday
                </span>
              </div>
            </div>

            {/* Main heading */}
            <div className="space-y-5">
              <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight drop-shadow-xl hover:drop-shadow-2xl transition-all duration-300">
                You are not designed to remember <span className="text-white/95">everything.</span>
              </h1>
              <p className="text-2xl lg:text-3xl font-bold text-white/95 drop-shadow-lg">
                <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-2xl border border-white/40">Memorae is.</span>
              </p>
            </div>

            {/* Subheading */}
            <p className="text-lg text-white/90 leading-relaxed max-w-lg drop-shadow-md font-semibold">
              Your AI memory partner that learns your business context, remembers every conversation, and gets smarter every day.
            </p>

            {/* Rating section */}
            <div className="flex items-center gap-4 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full w-fit hover:bg-white/25 transition-all duration-300 shadow-lg hover:shadow-xl border border-white/30">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-lg hover:scale-110 transition-transform duration-300">⭐</span>
                ))}
              </div>
              <span className="text-white font-black text-sm">4.8 · 60k+ users worldwide</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-black rounded-full hover:shadow-2xl hover:shadow-pink-500/50 transition-all hover:scale-110 duration-300 shadow-xl text-lg border-2 border-white/40 hover:border-white drop-shadow-md">
                Try for Free →
              </button>
              <button className="px-8 py-4 bg-white/30 backdrop-blur-sm text-white font-black rounded-full hover:bg-white/50 transition-all border-3 border-white text-lg hover:shadow-lg duration-300 drop-shadow-md">
                See Demo
              </button>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 pt-4 text-sm text-white/90 font-bold">
              <div className="flex items-center gap-2">
                <span className="text-lg">✓</span>
                <span>14 days free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">✓</span>
                <span>No credit card</span>
              </div>
            </div>
          </div>

          {/* Right Side - Dashboard Preview */}
          <div className="relative lg:block hidden">
            {/* Floating task card */}
            <div className="absolute -top-20 -left-32 bg-white rounded-3xl shadow-2xl p-6 w-72 animate-slide-in-left border-4 border-green-400 hover:shadow-3xl transition-all duration-300 hover:scale-105 group">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🔔</span>
                <span className="text-green-600 font-black text-sm uppercase">Reminder</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">Call the dentist and make an appointment</h3>
              <p className="text-gray-500 text-sm font-semibold">Monday, 26 · 8:00 AM</p>
            </div>

            {/* Main avatar orb */}
            <div className="relative flex justify-center items-center h-96">
              <div className="absolute w-64 h-64 bg-gradient-to-br from-purple-400 via-pink-300 to-blue-300 rounded-full blur-3xl opacity-60 animate-float"></div>
              
              {/* Cute mascot avatar */}
              <div className="relative z-10 w-52 h-52 bg-gradient-to-br from-purple-300 via-pink-200 to-blue-300 rounded-full flex items-center justify-center shadow-2xl animate-float-slow border-8 border-white/60 hover:shadow-3xl transition-all duration-300 hover:scale-110 group">
                <div className="text-8xl group-hover:scale-110 transition-transform duration-300">😊</div>
              </div>
            </div>

            {/* Right task panel */}
            <div className="absolute -bottom-10 -right-10 bg-white rounded-3xl shadow-2xl p-6 w-80 animate-slide-in-right hover:shadow-3xl transition-all duration-300 hover:scale-105 group border-4 border-blue-400/40">
              <div className="flex items-center justify-between mb-4">
                <span className="text-blue-600 font-black text-xs uppercase">📋 Pending Tasks</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">Your tasks</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700 font-semibold hover:text-blue-600 transition-colors group/item">
                  <span className="text-xl">🐶</span>
                  <span>Walk Paco</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-semibold hover:text-blue-600 transition-colors group/item">
                  <span className="text-xl">🛒</span>
                  <span>Do the grocery shopping</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-semibold hover:text-blue-600 transition-colors group/item">
                  <span className="text-xl">📧</span>
                  <span>Send a quote</span>
                </li>
              </ul>
            </div>

            {/* Floating social icons */}
            <div className="absolute left-0 bottom-1/3 space-y-4">
              <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-2xl hover:scale-110 transition-all duration-300 animate-float hover:shadow-xl border-4 border-white/60 cursor-pointer group">
                <span className="group-hover:rotate-180 transition-transform duration-500">🌀</span>
              </div>
              <div className="w-16 h-16 bg-green-500 rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-all duration-300 animate-float-fast hover:shadow-xl border-4 border-white/60 cursor-pointer group">
                <span className="text-2xl group-hover:scale-125 transition-transform">💬</span>
              </div>
              <div className="w-16 h-16 bg-blue-500 rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-all duration-300 animate-float hover:shadow-xl border-4 border-white/60 cursor-pointer group">
                <span className="text-2xl group-hover:scale-125 transition-transform">✈️</span>
              </div>
            </div>

            {/* Coming soon banner */}
            <div className="absolute -bottom-20 -right-5 bg-white rounded-3xl shadow-2xl p-5 w-72 hover:shadow-3xl transition-all duration-300 hover:scale-105 group border-4 border-blue-400/40">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-black text-blue-600 uppercase">⭐ Coming Soon</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-red-400 to-yellow-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300 border-2 border-white">
                  📧
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">Memorae arrives in Gmail soon</p>
                  <p className="text-xs text-gray-500 font-semibold">Never forget context again</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
