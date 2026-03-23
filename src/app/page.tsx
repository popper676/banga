import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-matcha-100/40 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-matcha-200/30 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-20 right-20 w-64 h-64 bg-matcha-100/50 rounded-full blur-2xl animate-float" />
      
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-dark rounded-2xl flex items-center justify-center shadow-dark">
            <span className="text-white font-bold text-xl">B</span>
          </div>
          <span className="text-xl font-bold text-dark">BANGA</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-dark-500 hover:text-dark transition-colors font-medium">Features</a>
          <a href="#workflow" className="text-dark-500 hover:text-dark transition-colors font-medium">Workflow</a>
          <Link 
            href="/otp" 
            className="px-6 py-2.5 rounded-full bg-dark text-white font-semibold hover:bg-dark-800 transition-all shadow-dark"
          >
            Go to Dashboard
          </Link>
        </div>
        <Link 
          href="/otp" 
          className="md:hidden px-5 py-2 rounded-full bg-dark text-white text-sm font-semibold"
        >
          Dashboard
        </Link>
      </nav>

      <section className="relative z-10 px-6 md:px-12 pt-12 md:pt-24 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-matcha-100 text-matcha-700 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-matcha animate-pulse" />
                Premium Photo Booth System
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight">
                Transform Events Into
                <span className="text-matcha block mt-2">Unforgettable Memories</span>
              </h1>
              
              <p className="text-lg text-dark-500 leading-relaxed max-w-xl">
                Professional Korean-style photo booth software with AI-powered styling, 
                cloud galleries, and instant QR sharing. Perfect for events, studios, and commercial use.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/otp"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-matcha text-white font-semibold shadow-matcha-lg hover:shadow-matcha transition-all transform hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Go to Dashboard
                </Link>
                <Link
                  href="/view/demo"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-dark-200 text-dark font-semibold hover:border-dark hover:bg-dark hover:text-white transition-all"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Preview Session
                </Link>
              </div>
            </div>
            
            <div className="relative lg:block hidden">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-matcha-200 to-matcha-300 rounded-[3rem] rotate-6 opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-br from-dark-900 to-dark-700 rounded-[3rem] shadow-2xl overflow-hidden">
                  <div className="absolute inset-4 border-2 border-white/10 rounded-[2rem]" />
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-matcha/20 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-matcha flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center">
                    <div className="text-6xl font-bold text-white mb-2">3</div>
                    <div className="text-white/60 text-sm">seconds</div>
                  </div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-matcha" />
                    <div className="w-2 h-2 rounded-full bg-white/30" />
                    <div className="w-2 h-2 rounded-full bg-white/30" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="relative z-10 px-6 md:px-12 py-20 bg-dark-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">Powerful Features</h2>
            <p className="text-dark-500 max-w-2xl mx-auto">Everything you need to run a professional photo booth business</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                title: "Multi-Shot Capture",
                desc: "Countdown timer with live preview and DSLR support",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                ),
                title: "AI Styling",
                desc: "Anime & Ghibli transformations with GPU processing",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                ),
                title: "Pro Printing",
                desc: "DNP RX1HS optimized with auto-cut for strips",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                ),
                title: "QR Sharing",
                desc: "Instant cloud gallery access via QR code scan",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group p-6 rounded-3xl bg-white border border-dark-100 hover:border-matcha-300 hover:shadow-matcha transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-matcha-100 text-matcha-600 flex items-center justify-center mb-5 group-hover:bg-matcha group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-dark text-lg mb-2">{feature.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="relative z-10 px-6 md:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">Simple Workflow</h2>
            <p className="text-dark-500 max-w-2xl mx-auto">From capture to sharing in seconds</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Capture", desc: "Take photos with countdown timer", icon: "camera" },
              { step: "02", title: "Style", desc: "Apply AI effects or keep original", icon: "sparkles" },
              { step: "03", title: "Print", desc: "High-quality photo strips output", icon: "printer" },
              { step: "04", title: "Share", desc: "Scan QR to download instantly", icon: "share" },
            ].map((item, i) => (
              <div key={i} className="relative">
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-gradient-to-r from-matcha-300 to-transparent" />
                )}
                <div className="relative z-10 text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-matcha text-white flex items-center justify-center text-xl font-bold shadow-matcha mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-dark text-lg mb-2">{item.title}</h3>
                  <p className="text-dark-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 md:px-12 py-20 bg-dark">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-dark-400 mb-10 text-lg">
            Access your admin dashboard to manage devices and sessions
          </p>
          <Link
            href="/otp"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-matcha text-white font-bold text-lg shadow-matcha-lg hover:shadow-matcha transition-all transform hover:-translate-y-1"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Go to Dashboard
          </Link>
        </div>
      </section>

      <footer className="relative z-10 px-6 md:px-12 py-8 bg-dark-900 border-t border-dark-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-matcha rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">B</span>
            </div>
            <span className="text-white font-semibold">Banga Photobooth</span>
          </div>
          <p className="text-dark-500 text-sm">
            &copy; 2025 Banga Photobooth. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
