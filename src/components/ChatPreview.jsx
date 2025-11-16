export default function ChatPreview() {
  const messages = [
    { id: 1, type: 'user', text: 'Help me organize my project timeline' },
    { id: 2, type: 'bot', text: 'I remember you\'re working on that Q4 product launch. Let\'s break this down by phases.' },
    { id: 3, type: 'user', text: 'Right, I need it done by end of September' },
    { id: 4, type: 'bot', text: 'Got it. Based on what we discussed last week about your team size, here\'s a realistic timeline...' }
  ]

  return (
    <section className="bg-gradient-to-br from-green-400 via-teal-400 to-blue-400 py-20 lg:py-28 relative overflow-hidden">
      {/* Floating accent */}
      <div className="absolute -top-40 right-1/4 w-96 h-96 bg-white/15 rounded-full blur-3xl opacity-50 pointer-events-none animate-float-slow"></div>
      
      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="space-y-12 animate-slide-in-left">
          <div className="space-y-3">
            <h2 className="text-4xl lg:text-5xl font-black text-white drop-shadow-lg">Conversations that remember</h2>
            <p className="text-lg font-bold text-white/95 drop-shadow">See how Memorae picks up context from previous chats and builds on your work</p>
          </div>

          {/* Chat Interface */}
          <div className="animate-bounce-in">
            <div className="animate-float">
              {/* Chat Container */}
              <div className="bg-white/95 backdrop-blur-sm rounded-3xl border-4 border-white shadow-2xl overflow-hidden hover:shadow-3xl transition-shadow duration-300">
                {/* Chat Header */}
                <div className="bg-gradient-to-r from-green-500 to-blue-500 px-6 py-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center font-bold text-xl bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                      M
                    </div>
                    <div>
                      <p className="text-white font-bold">Memorae</p>
                      <p className="text-green-100 text-xs font-bold">Always learning</p>
                    </div>
                  </div>
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                </div>

                {/* Messages Area */}
                <div className="p-6 space-y-4 h-64 bg-gradient-to-b from-gray-50 to-white overflow-y-auto">
                  {messages.map((msg, idx) => (
                    <div 
                      key={msg.id} 
                      className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-slide-in-left`}
                      style={{ animationDelay: `${idx * 150}ms` }}
                    >
                      <div className={`max-w-xs px-5 py-3 rounded-2xl text-sm font-semibold leading-relaxed ${
                        msg.type === 'user' 
                          ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg' 
                          : 'bg-gray-200 text-gray-900'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input Area */}
                <div className="border-t-2 border-gray-300 bg-gradient-to-r from-green-50 to-blue-50 px-6 py-4 flex gap-3">
                  <input 
                    type="text" 
                    placeholder="Type your message..." 
                    className="flex-1 px-5 py-3 bg-white border-2 border-gray-300 rounded-2xl text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all font-semibold disabled:opacity-50"
                    disabled
                  />
                  <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-2xl hover:shadow-lg transition-all text-sm font-bold shadow-md hover:scale-105 duration-300">
                    📤
                  </button>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/20 rounded-full blur-2xl animate-float"></div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-white/15 rounded-full blur-2xl animate-float-fast"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
