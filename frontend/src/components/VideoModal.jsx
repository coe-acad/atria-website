import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

/**
 * Lightbox video player. Closes on Escape, on backdrop click, or via the
 * close button, and locks background scroll while open.
 */
export default function VideoModal({
  src,
  poster,
  title,
  tagline,
  url,
  onClose,
}) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    // Lock background scroll without the layout shifting as the bar vanishes.
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [onClose]);

  // Portalled to <body>: the tool cards sit inside transformed ancestors
  // (hover lift + fade-up animation), which would otherwise become the
  // containing block for this fixed overlay.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} demo video`}
      onClick={onClose}
      className="animate-fade-in fixed inset-0 z-[100] flex items-center justify-center bg-brand-dark/90 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-5xl flex-col"
      >
        <div className="mb-3 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="font-display text-base font-semibold text-white sm:text-lg">
              {title}
            </p>
            {tagline && (
              <p className="mt-0.5 truncate text-sm text-white/55">{tagline}</p>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* max-h keeps the player inside short/landscape viewports */}
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          controlsList="nodownload"
          className="max-h-[70vh] w-full rounded-xl bg-black shadow-2xl"
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            Press <kbd className="font-sans font-semibold">Esc</kbd> to close
          </p>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 font-display text-sm font-semibold text-brand-navy transition hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              Open {title}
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
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
