import { useState } from 'react'
import { FAQ_ITEMS } from '../utils/constants'

export default function FAQ() {
  const [openId, setOpenId] = useState(1)

  return (
    <section id="faq" className="bg-gradient-to-br from-violet-400 via-purple-400 to-indigo-400 py-20 lg:py-28 relative overflow-hidden">
      {/* Floating accent */}
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/15 rounded-full blur-3xl opacity-50 pointer-events-none animate-float"></div>
      
      <div className="max-w-3xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="space-y-12 animate-slide-in-left">
          <div className="max-w-2xl">
            <h2 className="text-4xl lg:text-5xl font-black text-white drop-shadow-lg mb-4">Questions?</h2>
            <p className="text-lg font-bold text-white/95 drop-shadow">We've got answers</p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => (
              <div 
                key={item.id} 
                className="border-4 border-white rounded-2xl bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all shadow-lg animate-bounce-in duration-300"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <button
                  onClick={() => setOpenId(openId === item.id ? null : item.id)}
                  className="w-full px-6 py-4 text-left font-bold text-gray-900 hover:bg-white/50 transition-colors flex justify-between items-center group"
                >
                  <span className="group-hover:text-violet-600 transition-colors">{item.question}</span>
                  <span className={`text-violet-600 font-black transition-transform duration-300 text-2xl ${openId === item.id ? 'rotate-180' : ''}`}>
                    ↓
                  </span>
                </button>
                
                {openId === item.id && (
                  <div className="border-t-4 border-white/50 px-6 py-4 bg-gradient-to-r from-violet-50 to-purple-50 animate-slide-in-left">
                    <p className="text-gray-800 text-sm leading-relaxed font-semibold">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
