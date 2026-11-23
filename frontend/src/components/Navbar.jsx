export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-brand-dark/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-center px-6">
        <a href="/">
          <img
            src="/atria-logo.png"
            alt="Atria University"
            className="h-11 w-auto sm:h-12"
          />
        </a>
      </nav>
    </header>
  );
}
