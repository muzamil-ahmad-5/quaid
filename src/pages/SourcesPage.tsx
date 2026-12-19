import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { PageHero, usePageTitle } from '../components/PageHero';
import { SOURCES } from '../data/sources';
import type { SourceCategory } from '../types';

const CATEGORIES: Array<'All' | SourceCategory> = [
  'All',
  'Biography',
  'Timeline',
  'Speeches',
  'Quotes',
  'Documents',
  'Gallery',
];

export function SourcesPage() {
  usePageTitle(
    'Sources & References',
    'Complete reference library of Government of Pakistan, National Assembly, National Archives, Lincoln’s Inn, and academic sources supporting Quaid Archive.'
  );

  const location = useLocation();
  const [category, setCategory] = useState<'All' | SourceCategory>('All');
  const [highlightId, setHighlightId] = useState<string | null>(null);

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (!hash) return;
    setCategory('All');
    setHighlightId(hash);
    const timer = setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
    return () => clearTimeout(timer);
  }, [location.hash]);

  const filtered = useMemo(
    () => (category === 'All' ? SOURCES : SOURCES.filter((s) => s.category === category)),
    [category]
  );

  return (
    <div>
      <PageHero
        eyebrow="Historical Verification Library"
        title="Sources & References"
        subtitle="Every major historical date, speech excerpt, quotation, and archival photograph across Quaid Archive carries a unique citation ID linked directly to this institutional reference library."
        meta={`${SOURCES.length} Verified Entries · Primary Sources Prioritized`}
      />

      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-10">
        <div className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-sm border px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                category === cat
                  ? 'border-[#10291F] bg-[#10291F] text-[#F5F1E8]'
                  : 'border-[#10291F]/15 bg-[#FFFFFF] text-[#10291F] hover:border-[#C5A15B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((src) => {
            const isHighlighted = highlightId === src.id;
            return (
              <article
                key={src.id}
                id={src.id}
                className={`scroll-mt-28 rounded-sm border p-6 transition-all ${
                  isHighlighted
                    ? 'border-[#C5A15B] bg-[#FFFBF0] shadow-md ring-2 ring-[#C5A15B]/45'
                    : 'border-[#10291F]/12 bg-[#FFFFFF] shadow-sm'
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-sm bg-[#10291F] px-2.5 py-1 text-xs font-semibold tracking-wider text-[#D9BE83]">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {src.id}
                      </span>
                      <span className="rounded-sm bg-[#C5A15B]/15 px-2 py-0.5 text-[11px] font-medium text-[#10291F]">
                        {src.type}
                      </span>
                      <span className="text-[11px] uppercase tracking-wider text-[#101813]/50">
                        {src.category}
                      </span>
                    </div>

                    <h2 className="font-serif text-xl font-medium text-[#10291F]">
                      {src.title}
                    </h2>
                    <p className="text-sm font-medium text-[#9B7D42]">
                      {src.institution}
                      {src.publication ? ` · ${src.publication}` : ''}
                    </p>
                    <p className="text-sm leading-relaxed text-[#101813]/78">
                      <span className="font-semibold text-[#10291F]">Supports: </span>
                      {src.supports}
                    </p>
                  </div>

                  <a
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-[#10291F]/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#10291F] transition-colors hover:border-[#10291F] hover:bg-[#10291F] hover:text-[#F5F1E8]"
                  >
                    <span>Visit Source</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
