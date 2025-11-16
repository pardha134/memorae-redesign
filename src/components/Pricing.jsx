import { PRICING_PLANS } from '../utils/constants'

export default function Pricing() {
  return (
    <section id="pricing" className="bg-gradient-to-br from-lime-400 via-green-400 to-emerald-400 py-20 lg:py-28 relative overflow-hidden">
      {/* Floating accent */}
      <div className="absolute -top-40 left-1/3 w-96 h-96 bg-white/15 rounded-full blur-3xl opacity-50 pointer-events-none animate-float-slow"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="space-y-16 animate-slide-in-left">
          <div className="max-w-2xl">
            <h2 className="text-4xl lg:text-5xl font-black text-white drop-shadow-lg mb-4">Simple pricing</h2>
            <p className="text-lg font-bold text-white/95 drop-shadow">No surprises. No hidden fees.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {PRICING_PLANS.map((plan, idx) => (
              <div 
                key={plan.id}
                className={`rounded-3xl border-4 p-8 space-y-8 transition-all shadow-xl hover:shadow-2xl hover:scale-105 animate-bounce-in duration-300 ${
                  plan.popular 
                    ? 'border-white bg-white/95 backdrop-blur-sm transform md:scale-110' 
                    : 'border-white/80 bg-white/85 backdrop-blur-sm hover:border-white'
                }`}
                style={{ animationDelay: `${idx * 120}ms` }}
              >
                {plan.popular && (
                  <p className="text-xs font-black text-transparent bg-gradient-to-r from-lime-600 to-emerald-600 bg-clip-text uppercase tracking-wide">🏆 Most Popular</p>
                )}
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-gray-900">{plan.name}</h3>
                  <p className="text-gray-700 text-sm font-bold">{plan.description}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-5xl font-black text-transparent bg-gradient-to-r from-lime-600 to-emerald-600 bg-clip-text animate-float-fast">{plan.price}</p>
                  <p className="text-sm text-gray-600 font-bold">{plan.period}</p>
                </div>

                <button className={`w-full py-3 rounded-2xl font-bold text-sm transition-all hover:scale-110 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-lime-500 to-emerald-500 text-white shadow-lg'
                    : 'border-2 border-gray-300 text-gray-900 hover:border-gray-400'
                }`}>
                  {plan.cta}
                </button>

                <ul className="space-y-3">
                  {plan.features.map((feature, featIdx) => (
                    <li key={featIdx} className="flex gap-3 items-start text-sm text-gray-700 hover:text-emerald-600 transition-colors font-bold">
                      <span className="text-lime-600">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
