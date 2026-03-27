export default function Home() {
  
  
  const benefits = [
    "Des coachs spécialisés selon ton niveau",
    "Un accompagnement personnalisé",
    "Des profils clairs et rassurants",
    "Une progression plus rapide et mieux structurée"
  ]
  
  return (
    <main className="relative min-h-screen text-white flex flex-col justify-between bg-gradient-to-b from-zinc-950 via-zinc-900 to-black overflow-hidden">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-500/20 blur-[150px] rounded-full"></div>
      
      <header className="relative z-20 border-b border-white/10 backdrop-blur-sm bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <img src="/logo.svg" alt="SmashLab" className="h-16 w-auto" />

          <nav className="hidden md:flex items-center gap-10 text-sm text-white/75">
            <a href="#concept" className="hover:text-white transition relative group">
              Concept
              <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#fonctionnement" className="hover:text-white transition relative group">
              Fonctionnement
              <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#coachs" className="hover:text-white transition relative group">
              Coachs
              <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <button className="hidden sm:inline-flex px-5 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
              Devenir coach
            </button>
            <button className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 transition shadow-[0_0_20px_rgba(255,0,0,0.25)]">
              Connexion
            </button>
          </div>
        </div>
      </header>
          


      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 flex-1 overflow-hidden">

      

        {/* OVERLAY DARK */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/70"></div>

        {/* CONTENU */}
        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight max-w-3xl leading-tight mx-auto">
            Dépasse tes limites et monte rapidement en classement avec{" "}
            <span className="text-red-500 drop-shadow-[0_0_10px_rgba(255,0,0,0.7)]">
              SmashLab
            </span>
          </h1>

          <p className="mt-6 text-gray-300 max-w-xl mx-auto leading-relaxed text-lg">
            Trouve les meilleurs coachs proches de toi.
          </p>

          <button className="mt-8 bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg text-lg font-semibold transition shadow-[0_0_20px_rgba(255,0,0,0.4)]">
            Commencer
          </button>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="text-center px-6 py-4  text-sm text-white/80">
        © 2026 SmashLab — Tous droits réservés
      </footer>

    </main>
  );
}