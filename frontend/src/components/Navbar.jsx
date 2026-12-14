export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-brand-dark/90 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-6">
        <a href="/" className="shrink-0" aria-label="Atria University home">
          <img
            src="/atria-logo.png"
            alt="Atria University"
            className="h-11 w-auto sm:h-12"
          />
        </a>

        <a
          href="#tools"
          className="font-display text-sm font-medium text-white/70 transition hover:text-white"
        >
          Tools
        </a>
      </nav>
    </header>
  );
}
