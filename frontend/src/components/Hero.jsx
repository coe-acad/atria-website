export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-dark pb-36 pt-20 text-white sm:pb-40 sm:pt-24">
      {/* decorative background */}
      <div className="pointer-events-none absolute inset-0">
        {/* dot grid */}
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 80% 65% at 50% 35%, black, transparent)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 65% at 50% 35%, black, transparent)",
          }}
        />
        {/* gradient glows */}
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-brand-purple/40 blur-[120px]" />
        <div className="absolute -right-20 top-20 h-80 w-80 rounded-full bg-brand-gold/15 blur-[120px]" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand-green/15 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <p className="mb-6 inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-brand-gray backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-green" />
          </span>
          India&apos;s First Liberal STEM University
        </p>

        <h1
          className="animate-fade-up text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-[4rem]"
          style={{ animationDelay: "90ms" }}
        >
          Learn faster with{" "}
          <span className="bg-gradient-to-r from-brand-gold via-amber-300 to-brand-gold bg-clip-text text-transparent">
            AI-powered
          </span>{" "}
          tools
        </h1>

        <p
          className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-brand-gray"
          style={{ animationDelay: "180ms" }}
        >
          A suite of learning tools built for Atria University — build a full
          course from your own materials, grade answer sheets, and quiz
          yourself before an exam does. Pick a tool below to get started.
        </p>

        <div
          className="mt-10 flex animate-fade-up flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ animationDelay: "270ms" }}
        >
          <a
            href="#tools"
            className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-8 py-3 font-display font-semibold text-brand-navy shadow-lg shadow-brand-gold/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-gold/30"
          >
            Explore Tools
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </a>
          <a
            href="https://www.atriauniversity.edu.in/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3 font-display font-semibold text-white/90 transition hover:border-brand-green/60 hover:text-brand-green"
          >
            About Atria
          </a>
        </div>
      </div>
    </section>
  );
}
