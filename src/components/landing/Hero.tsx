import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/60 mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Conecta tu GitHub. Todo automático.
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Tu portfolio de{' '}
          <span className="gradient-text">developer</span>
          <br />
          en 10 segundos
        </h1>

        <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
          Conecta tu GitHub y obtén un portfolio profesional impresionante.
          Se actualiza solo cuando codeas. Sin mantenimiento, sin esfuerzo.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/api/auth/callback"
            className="group relative px-8 py-4 bg-gradient-to-r from-amber-600/80 to-amber-500/80 rounded-xl text-white font-semibold text-lg hover:from-amber-500 hover:to-amber-400 transition-all duration-300 glow"
          >
            <span className="relative z-10 flex items-center gap-2">
              Crear mi portfolio gratis
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>

          <Link
            href="#demo"
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl text-white/70 font-semibold text-lg hover:bg-white/10 transition-all"
          >
            Ver demo
          </Link>
        </div>

        <div className="mt-16 flex items-center justify-center gap-8 text-white/40 text-sm">
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
            Sin registro manual
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
            Se actualiza solo
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
            Diseño premium
          </span>
        </div>
      </div>
    </section>
  );
}
