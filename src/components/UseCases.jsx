import { USE_CASES } from '../utils/constants'

export default function UseCases() {
  return (
    <section id="use-cases" className="bg-gradient-to-br from-cyan-400 via-blue-400 to-indigo-400 py-20 lg:py-28 relative overflow-hidden">
      {/* Floating accent */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/15 rounded-full blur-3xl opacity-50 pointer-events-none animate-float"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="space-y-16 animate-slide-in-left">
          <div className="max-w-2xl">
            <h2 className="text-4xl lg:text-5xl font-black text-white drop-shadow-lg mb-4">Who uses Memorae</h2>
            <p className="text-lg font-bold text-white/95 drop-shadow">From startups to enterprises</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {USE_CASES.map((useCase, idx) => (
              <div 
                key={useCase.id} 
                className="bg-white/90 backdrop-blur-sm rounded-3xl border-4 border-white p-8 space-y-4 hover:shadow-2xl transition-all group shadow-xl hover:scale-105 animate-bounce-in duration-300"
                style={{ animationDelay: `${idx * 120}ms` }}
              >
                <p className="inline-block px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-400 text-white rounded-full text-xs font-bold">{useCase.audience}</p>
                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{useCase.title}</h3>
                <p className="text-gray-700 leading-relaxed font-semibold">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
