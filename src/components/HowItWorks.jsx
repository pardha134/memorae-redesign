import { HOW_IT_WORKS_STEPS } from '../utils/constants'

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-gradient-to-br from-orange-400 via-red-400 to-pink-400 py-20 lg:py-28 relative overflow-hidden">
      {/* Floating accent */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white/15 rounded-full blur-3xl opacity-50 pointer-events-none animate-float"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="space-y-16 animate-slide-in-left">
          <div className="max-w-2xl">
            <h2 className="text-4xl lg:text-5xl font-black text-white drop-shadow-lg mb-4">Get Started in Minutes</h2>
            <p className="text-lg font-bold text-white/95 drop-shadow">Simple onboarding process designed for busy teams</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <div 
                key={step.id} 
                className="space-y-4 bg-white/90 backdrop-blur-sm p-8 rounded-3xl border-4 border-white hover:shadow-2xl transition-all hover:scale-105 animate-bounce-in duration-300 shadow-xl"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center text-white font-bold text-lg shadow-lg animate-float-fast">
                  {step.id}
                </div>
                <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed font-semibold">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
