import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Fuse from 'fuse.js';
import { ArrowRight, Search } from 'lucide-react';
import { PageHero, usePageTitle } from '../components/PageHero';
import { BIO_CHAPTERS } from '../data/biography';
import { TIMELINE_EVENTS } from '../data/timeline';
import { SPEECHES } from '../data/speeches';
import { QUOTES } from '../data/quotes';
import { VISION_PILLARS } from '../data/vision';
import { ARCHIVE_DOCUMENTS } from '../data/documents';
import { SOURCES } from '../data/sources';
import type { SearchableItem, SourceCategory } from '../types';

const SUGGESTIONS = [
  '11 August 1947',
  'Lincoln’s Inn',
  'Fourteen Points',
  'Lahore Resolution',
  'State Bank',
  'Education',
  'Unity',
  'Constitutionalism',
];

const FILTERS: Array<'All' | SourceCategory> = [
  'All',
  'Biography',
  'Timeline',
  'Speeches',
  'Quotes',
  'Vision',
  'Documents',
];

export function SearchPage() {
  usePageTitle(
    'Global Archive Search',
    'Search across Quaid Archive’s biography chapters, timeline events, speeches, verified quotes, vision pillars, and primary historical documents.'
  );

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'All' | SourceCategory>('All');

  const corpus = useMemo<SearchableItem[]>(() => {
    return [
      ...BIO_CHAPTERS.map((c) => ({
        id: `bio-${c.id}`,
        type: 'Biography' as const,
        title: `Chapter ${c.number}: ${c.title}`,
        subtitle: c.period,
        snippet: `${c.summary} ${c.paragraphs[0]}`,
        route: `/biography#${c.id}`,
        date: c.period,
      })),
      ...TIMELINE_EVENTS.map((e) => ({
        id: `tl-${e.id}`,
        type: 'Timeline' as const,
        title: e.title,
        subtitle: `${e.category} · ${e.location}`,
        snippet: `${e.summary} ${e.details}`,
        route: '/timeline',
        date: e.dateLabel,
      })),
      ...SPEECHES.map((s) => ({
        id: `sp-${s.id}`,
        type: 'Speeches' as const,
        title: s.title,
        subtitle: s.location,
        snippet: `${s.background} ${s.excerpt[0]}`,
        route: `/speeches?id=${s.id}`,
        date: s.date,
      })),
      ...QUOTES.map((q) => ({
        id: `qt-${q.id}`,
        type: 'Quotes' as const,
        title: `“${q.text.slice(0, 88)}${q.text.length > 88 ? '…' : ''}”`,
        subtitle: `${q.category} · ${q.occasion}`,
        snippet: q.context,
        route: '/quotes',
        date: q.date,
      })),
      ...VISION_PILLARS.map((v) => ({
        id: `vs-${v.id}`,
        type: 'Vision' as const,
        title: v.title,
        subtitle: v.subtitle,
        snippet: `${v.summary} ${v.historicalContext}`,
        route: `/vision#${v.id}`,
      })),
      ...ARCHIVE_DOCUMENTS.map((d) => ({
        id: `dc-${d.id}`,
        type: 'Documents' as const,
        title: d.title,
        subtitle: `${d.refCode} · ${d.institution}`,
        snippet: d.description,
        route: '/documents',
        date: d.date,
      })),
      ...SOURCES.map((s) => ({
        id: `sr-${s.id}`,
        type: s.category,
        title: `${s.id} — ${s.title}`,
        subtitle: s.institution,
        snippet: s.supports,
        route: `/sources#${s.id}`,
      })),
    ];
  }, []);

  const fuse = useMemo(
    () =>
      new Fuse(corpus, {
        keys: [
          { name: 'title', weight: 0.45 },
          { name: 'subtitle', weight: 0.2 },
          { name: 'snippet', weight: 0.25 },
          { name: 'date', weight: 0.1 },
        ],
        threshold: 0.34,
        ignoreLocation: true,
      }),
    [corpus]
  );

  const results = useMemo(() => {
    const trimmed = query.trim();
    const base = trimmed ? fuse.search(trimmed).map((r) => r.item) : corpus.slice(0, 12);
    return filter === 'All' ? base : base.filter((item) => item.type === filter);
  }, [query, filter, fuse, corpus]);

  return (
    <div>
      <PageHero
        eyebrow="Global Search Engine"
        title="Search the Complete Archive"
        subtitle="Instant fuzzy search across biography chapters, chronological milestones, verified speeches, quotations, vision pillars, documents, and institutional references."
        meta={`${corpus.length} Indexed Records · Powered by Fuse.js`}
      />

      <section className="mx-auto max-w-5xl px-6 py-14 lg:px-10">
        <div className="rounded-sm border border-[#10291F]/15 bg-[#FFFFFF] p-6 shadow-sm sm:p-8">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9B7D42]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search speeches, dates, events, principles, or source IDs (e.g. SPEECH-001)..."
              aria-label="Global search input"
              autoFocus
              className="w-full rounded-sm border border-[#10291F]/25 bg-[#FBF9F4] py-4 pl-12 pr-4 text-base text-[#101813] placeholder:text-[#101813]/45 focus:border-[#C5A15B] focus:outline-none"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#101813]/50">
              Try:
            </span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="rounded-sm border border-[#C5A15B]/45 bg-[#C5A15B]/10 px-2.5 py-1 text-xs font-medium text-[#10291F] hover:bg-[#C5A15B]/25"
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-[#10291F]/10 pt-5">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-sm border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  filter === cat
                    ? 'border-[#10291F] bg-[#10291F] text-[#F5F1E8]'
                    : 'border-[#10291F]/15 bg-[#FBF9F4] text-[#10291F] hover:border-[#C5A15B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#101813]/60">
          <span>
            {query.trim()
              ? `${results.length} results for “${query.trim()}”`
              : 'Featured Archive Entries'}
          </span>
        </div>

        <div className="mt-4 space-y-3.5">
          {results.length === 0 ? (
            <div className="rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-12 text-center">
              <p className="font-serif text-xl text-[#10291F]">
                No matching records found.
              </p>
              <p className="mt-2 text-sm text-[#101813]/65">
                Try another keyword, date, or switch the category filter back to All.
              </p>
            </div>
          ) : (
            results.slice(0, 30).map((item) => (
              <Link
                key={item.id}
                to={item.route}
                className="group block rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-5 transition-colors hover:border-[#C5A15B] hover:shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="rounded-sm bg-[#10291F]/8 px-2 py-0.5 font-semibold uppercase tracking-wider text-[#10291F]">
                    {item.type}
                  </span>
                  {item.date && <span className="font-medium text-[#9B7D42]">{item.date}</span>}
                </div>
                <h2 className="mt-2 font-serif text-xl font-medium text-[#10291F] group-hover:text-[#9B7D42]">
                  {item.title}
                </h2>
                <div className="mt-0.5 text-xs text-[#101813]/55">{item.subtitle}</div>
                <p className="mt-2 line-clamp-2 text-sm text-[#101813]/75">{item.snippet}</p>
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#10291F]">
                  <span>Open Record</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
