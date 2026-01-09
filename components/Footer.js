export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-sky-900 via-blue-900 to-indigo-900">
      {/* Glass overlay background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/5 backdrop-blur-[2px]"></div>
      
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      {/* Main content with glass effect */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto p-8 lg:p-12">
          {/* Logo and tagline */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center mb-6 p-4 rounded-2xl bg-gradient-to-r from-blue-600/20 to-cyan-500/20 backdrop-blur-md border border-blue-400/30 shadow-[0_8px_32px_rgba(59,130,246,0.2)]">
              <div className="relative">
                <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-pulse shadow-lg"></div>
              </div>
            </div>
            
            <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-300 via-sky-200 to-blue-300 bg-clip-text text-transparent mb-4 tracking-tight">
              Paradise Travel Planner
            </h2>
            <p className="text-blue-200 text-xl font-light tracking-wide backdrop-blur-sm px-4 py-2 rounded-full inline-block bg-blue-900/30 border border-blue-500/20">
              Your Gateway to World's Most Beautiful Destinations
            </p>
          </div>

          {/* Contact information grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Email */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl backdrop-blur-lg border border-blue-400/30 transform group-hover:scale-[1.02] transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"></div>
              <div className="relative p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 mb-6 shadow-lg group-hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] transition-all duration-500">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <p className="text-cyan-300 font-semibold text-lg mb-2">Email</p>
                <a href="mailto:contact@paradisetravel.com" className="text-xl text-white hover:text-cyan-200 transition-colors duration-300 inline-block">
                  contact@paradisetravel.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 to-blue-500/10 rounded-2xl backdrop-blur-lg border border-blue-400/30 transform group-hover:scale-[1.02] transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(14,165,233,0.3)]"></div>
              <div className="relative p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-sky-500 to-blue-400 mb-6 shadow-lg group-hover:shadow-[0_0_25px_rgba(56,189,248,0.5)] transition-all duration-500">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                </div>
                <p className="text-cyan-300 font-semibold text-lg mb-2">Contact</p>
                <p className="text-xl text-white">+91 98765 43210</p>
              </div>
            </div>

            {/* Location */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-2xl backdrop-blur-lg border border-blue-400/30 transform group-hover:scale-[1.02] transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]"></div>
              <div className="relative p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 mb-6 shadow-lg group-hover:shadow-[0_0_25px_rgba(8,145,178,0.5)] transition-all duration-500">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <p className="text-cyan-300 font-semibold text-lg mb-2">Location</p>
                <p className="text-xl text-white">Paradise Street, Dream City, India</p>
              </div>
            </div>
          </div>

          {/* Footer bottom */}
          <div className="pt-8 border-t border-blue-700/30">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-center md:text-left mb-6 md:mb-0">
                <p className="text-blue-300/90 text-lg">
                  © {new Date().getFullYear()} Paradise Travel Planner
                </p>
                <p className="text-blue-400/70 text-sm mt-1">
                  Crafting unforgettable journeys since 2023
                </p>
              </div>
              
              {/* Social/Decoration Icons */}
              <div className="flex items-center space-x-6">
                <div className="flex space-x-5">
                  {['✈️', '🏝️', '🌅', '🗺️'].map((icon, index) => (
                    <div 
                      key={index}
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600/30 to-cyan-500/30 backdrop-blur-md border border-blue-400/40 flex items-center justify-center text-xl cursor-pointer transform hover:scale-110 hover:rotate-12 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300"
                    >
                      {icon}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Tagline */}
            <div className="text-center mt-8">
              <p className="text-blue-300/80 italic text-lg bg-gradient-to-r from-blue-900/30 via-transparent to-blue-900/30 py-3 rounded-xl backdrop-blur-sm">
                "Discover paradise, one destination at a time. ✨"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Animated floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-3 h-3 bg-gradient-to-r from-cyan-400/40 to-blue-400/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${4 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Bottom wave effect */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
                opacity=".25" 
                fill="url(#gradient)" 
                className="fill-current text-blue-800/30"/>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" 
                opacity=".5" 
                fill="url(#gradient)" 
                className="fill-current text-blue-700/20"/>
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </footer>
  );
}