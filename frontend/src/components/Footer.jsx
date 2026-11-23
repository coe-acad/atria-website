export default function Footer() {
  return (
    <footer className="relative bg-brand-navy text-sm text-brand-gray">
      {/* accent hairline */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-green/50 to-transparent" />

      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
          <div className="max-w-sm">
            <a href="/" className="inline-block">
              <img
                src="/atria-logo.png"
                alt="Atria University"
                className="h-9 w-auto"
              />
            </a>
            <p className="mt-4 leading-relaxed">
              Empowering the next generation of innovators through
              industry-aligned education.
            </p>
          </div>

          <nav className="flex flex-col items-center gap-2.5 sm:items-end">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              Links
            </span>
            <a
              href="#tools"
              className="transition hover:text-brand-gold"
            >
              AI Tools
            </a>
            <a
              href="https://www.atriauniversity.edu.in/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-brand-gold"
            >
              Main Website
            </a>
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Atria University. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
