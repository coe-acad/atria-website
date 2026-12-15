import ToolCard from "./ToolCard.jsx";
import { FALLBACK_TOOLS } from "../data/tools.js";

const COUNT_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six"];

// Tools flagged `hidden` stay in the data (and in the API response) but are
// kept off the home page. Drop the flag in tools.json / tools.js to restore one.
const isVisible = (tool) => !tool.hidden;

function SkeletonCard({ withCover }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Mirrors the real card's video cover so nothing jumps on load */}
      {withCover && <div className="skeleton-shimmer aspect-video w-full" />}

      <div className={`px-7 pb-7 ${withCover ? "pt-6" : "pt-7"}`}>
        <div className="flex items-start justify-between">
          <div className="skeleton-shimmer h-14 w-14 rounded-xl" />
          <div className="skeleton-shimmer h-6 w-20 rounded-full" />
        </div>
        <div className="skeleton-shimmer mt-6 h-5 w-2/5 rounded-md" />
        <div className="skeleton-shimmer mt-3 h-4 w-3/5 rounded-md" />
        <div className="mt-5 space-y-2.5">
          <div className="skeleton-shimmer h-3.5 w-full rounded-md" />
          <div className="skeleton-shimmer h-3.5 w-11/12 rounded-md" />
          <div className="skeleton-shimmer h-3.5 w-4/5 rounded-md" />
        </div>
        <div className="skeleton-shimmer mt-7 h-12 w-full rounded-xl" />
      </div>
    </div>
  );
}

export default function ToolsGrid({ tools, loading }) {
  const visibleTools = tools.filter(isVisible);
  const skeletons = FALLBACK_TOOLS.filter(isVisible);
  const count = (loading ? skeletons : visibleTools).length;
  const countWord = COUNT_WORDS[count] ?? count;

  return (
    <section
      id="tools"
      className="relative z-10 -mt-14 scroll-mt-10 rounded-t-[2.5rem] bg-[#f8f9fc] sm:rounded-t-[3rem]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="mb-14 text-center">
          <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-brand-purple">
            Our Tools
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Everything you need to learn better
          </h2>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-brand-purple via-brand-green to-brand-gold" />
          <p className="mx-auto mt-5 max-w-xl text-slate-500">
            {countWord} tools, one goal — watch a quick demo or open any tool.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
            {skeletons.map((tool) => (
              <SkeletonCard key={tool.id} withCover={Boolean(tool.video)} />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
            {visibleTools.map((tool, i) => (
              <div
                key={tool.id}
                className="animate-fade-up"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <ToolCard tool={tool} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
