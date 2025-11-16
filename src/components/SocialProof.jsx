export default function SocialProof() {
  const testimonials = [
    { id: 1, name: 'Sarah Chen', role: 'Product Manager', text: 'Finally, a chatbot that actually remembers what I told it last week. Saves me hours on context.' },
    { id: 2, name: 'James Wilson', role: 'Software Engineer', text: 'I use Memorae for code reviews and debugging. It remembers my codebase patterns.' },
    { id: 3, name: 'Maria Garcia', role: 'Designer', text: 'It understands my design system and brand guidelines now. Much better than starting over each time.' }
  ]

  const stats = [
    { number: '50K+', label: 'Active users', icon: '👥' },
    { number: '5M+', label: 'Conversations', icon: '💬' },
    { number: '99.9%', label: 'Uptime', icon: '⚡' },
  ]

  return (
    <section className="bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400 py-20 lg:py-28 relative overflow-hidden">
      {/* Floating accent */}
      <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-white/15 rounded-full blur-3xl opacity-50 pointer-events-none animate-float-slow"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="space-y-16 animate-slide-in-left">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className="space-y-2 bg-white/90 backdrop-blur-sm p-6 rounded-3xl border-4 border-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all animate-bounce-in duration-300"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <p className="text-4xl">{stat.icon}</p>
                <p className="text-3xl font-black text-transparent bg-gradient-to-r from-yellow-600 to-red-600 bg-clip-text animate-float-fast">
                  {stat.number}
                </p>
                <p className="text-gray-700 text-sm font-bold">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div 
                key={testimonial.id} 
                className="bg-white/90 backdrop-blur-sm rounded-3xl border-4 border-white p-8 space-y-6 hover:shadow-2xl transition-all shadow-xl hover:scale-105 animate-bounce-in duration-300"
                style={{ animationDelay: `${idx * 120}ms` }}
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-2xl animate-bounce" style={{ animationDelay: `${i * 100}ms` }}>⭐</span>
                  ))}
                </div>
                <p className="text-gray-900 leading-relaxed font-semibold">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-xs text-gray-600 font-semibold">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
