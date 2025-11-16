export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-950 text-gray-300 border-t-4 border-white/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-pink-400 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
                <span className="text-white font-black text-xl">M</span>
              </div>
              <span className="text-xl font-black text-white">Memorae</span>
            </div>
            <p className="text-sm text-gray-400 font-bold">AI Memory Platform for Modern Teams</p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors font-bold">Twitter</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors font-bold">LinkedIn</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors font-bold">GitHub</a>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-black text-white uppercase tracking-wide">Product</p>
            <ul className="space-y-2">
              {['Features', 'Pricing', 'Security', 'Roadmap'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors font-bold">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-black text-white uppercase tracking-wide">Company</p>
            <ul className="space-y-2">
              {['About', 'Blog', 'Careers', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors font-bold">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-black text-white uppercase tracking-wide">Legal</p>
            <ul className="space-y-2">
              {['Privacy', 'Terms', 'Cookies', 'Compliance'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors font-bold">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p className="font-bold">© {currentYear} Memorae. All rights reserved.</p>
          <p className="font-bold">Made with ❤️ for teams that value productivity</p>
        </div>
      </div>
    </footer>
  )
}
