import { FEATURES } from '../utils/constants'

export default function Features() {
  return (
    <section id="features" className="bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 py-20 lg:py-28 relative overflow-hidden">
      {/* Floating accent */}
      <div className="absolute -top-40 right-1/3 w-96 h-96 bg-white/15 rounded-full blur-3xl opacity-50 pointer-events-none animate-float-slow"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="space-y-16 animate-slide-in-left">
          <div className="max-w-2xl">
            <h2 className="text-4xl lg:text-5xl font-black text-white drop-shadow-lg mb-4">Powerful Features</h2>
            <p className="text-lg font-bold text-white/95 drop-shadow">Enterprise-grade capabilities designed for modern businesses</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature, idx) => (
              <div 
                key={feature.id} 
                className="bg-white/90 backdrop-blur-sm rounded-3xl border-4 border-white p-8 space-y-4 hover:shadow-2xl transition-all group shadow-xl hover:scale-105 animate-bounce-in duration-300"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <div className="text-5xl group-hover:scale-125 transition-transform duration-300 animate-float-fast">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed font-semibold">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
