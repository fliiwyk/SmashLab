export default function Home() {
  return (
    <main className="relative min-h-screen text-white flex flex-col justify-between bg-gradient-to-b from-zinc-950 via-zinc-900 to-black overflow-hidden">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-500/20 blur-[150px] rounded-full"></div>
      
      <header className="flex justify-between items-center px-6 py-4 bg-transparent relative z-20">
  
  <img
    src="/logo.svg"
    alt="SmashLab"
    className="h-16"
  />

  <button className="bg-red-500/20 backdrop-blur px-4 py-2 rounded-lg hover:bg-red-500/40 transition">
    Connexion
  </button>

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