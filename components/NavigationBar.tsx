export default function NavigationBar() {
  return (
    <header className="section-shell pt-4 sm:pt-6">
      <div className="panel glow-ring flex min-h-16 items-center justify-between rounded-[1.75rem] px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/8 text-sm font-semibold text-[var(--accent-gold)]">
            OA
          </div>
          <div>
            <p className="display-font text-xl leading-none tracking-[0.2em] text-white sm:text-2xl">
              Ongaku Atlas
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-white/45">
              Anime music community
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-white/70 lg:flex">
          <a href="#map">Map</a>
          <a href="#artists">Artists</a>
          <a href="#chat">Global Chat</a>
          <a href="#community">Community Wall</a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button className="min-h-11 rounded-full border border-white/15 px-4 text-sm font-medium text-white/78 transition hover:border-white/35 hover:text-white">
            Spotify Login
          </button>
          <button className="min-h-11 rounded-full bg-[var(--accent-gold)] px-4 text-sm font-semibold text-slate-950 transition hover:bg-[#ffd98e]">
            Join Listening Room
          </button>
        </div>
      </div>
    </header>
  );
}
