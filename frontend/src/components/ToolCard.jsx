import { useState } from "react";
import { TOOL_ICONS } from "./icons.jsx";
import VideoModal from "./VideoModal.jsx";

const ACCENTS = {
  purple: {
    tile: "bg-brand-purple/10 text-brand-purple",
    ring: "hover:border-brand-purple/40",
    shadow: "hover:shadow-brand-purple/10",
    bar: "bg-gradient-to-r from-brand-purple to-indigo-400",
    cover: "from-brand-purple to-indigo-500",
    button: "bg-brand-purple hover:bg-brand-purple-dark text-white",
  },
  gold: {
    tile: "bg-brand-gold/15 text-amber-600",
    ring: "hover:border-brand-gold/60",
    shadow: "hover:shadow-brand-gold/15",
    bar: "bg-gradient-to-r from-brand-gold to-amber-300",
    cover: "from-brand-gold to-amber-500",
    button: "bg-brand-gold hover:bg-amber-400 text-brand-navy",
  },
  teal: {
    tile: "bg-teal-500/10 text-teal-600",
    ring: "hover:border-teal-500/40",
    shadow: "hover:shadow-teal-500/10",
    bar: "bg-gradient-to-r from-teal-500 to-emerald-400",
    cover: "from-teal-500 to-emerald-500",
    button: "bg-teal-600 hover:bg-teal-700 text-white",
  },
  blue: {
    tile: "bg-sky-500/10 text-sky-600",
    ring: "hover:border-sky-500/40",
    shadow: "hover:shadow-sky-500/10",
    bar: "bg-gradient-to-r from-sky-500 to-cyan-400",
    cover: "from-sky-500 to-cyan-500",
    button: "bg-sky-600 hover:bg-sky-700 text-white",
  },
};

export default function ToolCard({ tool }) {
  const accent = ACCENTS[tool.accent] ?? ACCENTS.purple;
  const Icon = TOOL_ICONS[tool.id] ?? TOOL_ICONS["course-copilot"];
  const comingSoon = tool.status === "coming-soon";
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${accent.ring} ${accent.shadow}`}
    >
      {/* accent bar revealed on hover */}
      <span
        className={`absolute inset-x-0 top-0 z-20 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${accent.bar}`}
      />

      {tool.video && (
        <button
          type="button"
          onClick={() => setVideoOpen(true)}
          aria-label={`Play the ${tool.name} demo video`}
          className={`group/video relative block w-full overflow-hidden border-b border-slate-200/80 bg-gradient-to-br ${accent.cover} focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white`}
        >
          {/* First frame of the demo stands in for a poster image. The accent
              gradient behind it shows through if the frame never paints. */}
          <video
            src={`${tool.video}#t=0.1`}
            muted
            playsInline
            preload="metadata"
            tabIndex={-1}
            aria-hidden="true"
            className="aspect-video w-full object-cover transition duration-500 group-hover/video:scale-[1.04]"
          />

          {/* Darkens on hover so the play control keeps its contrast */}
          <span className="absolute inset-0 bg-brand-dark/15 transition duration-300 group-hover/video:bg-brand-dark/35" />

          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 shadow-xl ring-1 ring-black/5 transition duration-300 group-hover/video:scale-110 group-hover/video:bg-white">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="ml-0.5 text-brand-navy"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>

          <span className="absolute bottom-3 left-4 flex items-center gap-1.5 rounded-full bg-brand-dark/55 px-2.5 py-1 font-display text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            Watch demo
          </span>
        </button>
      )}

      <div
        className={`flex flex-1 flex-col px-7 pb-7 ${tool.video ? "pt-6" : "pt-7"}`}
      >
        <div className="flex items-start justify-between">
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${accent.tile}`}
          >
            <Icon />
          </span>
          {comingSoon ? (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Coming Soon
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-green-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
              Live
            </span>
          )}
        </div>

        <h3 className="mt-5 text-xl font-semibold text-brand-navy">
          {tool.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-slate-400">{tool.tagline}</p>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-600">
          {tool.description}
        </p>

        {tool.note && (
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-[13px] leading-relaxed text-amber-800">
            <span className="font-semibold">Note:</span> {tool.note}
          </p>
        )}

        {comingSoon ? (
          <button
            disabled
            className="mt-6 w-full cursor-not-allowed rounded-xl bg-slate-100 py-3 font-display text-sm font-semibold text-slate-400"
          >
            Coming Soon
          </button>
        ) : (
          <a
            href={tool.url}
            target="_blank"
            rel="noreferrer"
            className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-display text-sm font-semibold transition ${accent.button}`}
          >
            Open {tool.name}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition group-hover:translate-x-0.5"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        )}
      </div>

      {videoOpen && (
        <VideoModal
          src={tool.video}
          title={tool.name}
          tagline={tool.tagline}
          url={comingSoon ? null : tool.url}
          onClose={() => setVideoOpen(false)}
        />
      )}
    </div>
  );
}
