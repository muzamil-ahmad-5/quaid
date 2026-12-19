import { useMemo, useState } from 'react';
import { Check, Copy, Quote as QuoteIcon, Search, Share2 } from 'lucide-react';
import { PageHero, usePageTitle } from '../components/PageHero';
import { SourceBadge } from '../components/SourceBadge';
import { QUOTES } from '../data/quotes';
import type { QuoteCategory, QuoteEntry } from '../types';

const CATEGORIES: Array<'All' | QuoteCategory> = [
  'All',
  'Unity',
  'Faith',
  'Discipline',
  'Education',
  'Democracy',
  'Leadership',
  'National Responsibility',
];

export function QuotesPage() {
  usePageTitle(
    'Verified Quotes & Sayings',
    'Curated quotation library of Quaid-e-Azam Muhammad Ali Jinnah featuring historical context, source verification, copy, and sharing.'
  );

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | QuoteCategory>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return QUOTES.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      const matchQuery =
        !q ||
        item.text.toLowerCase().includes(q) ||
        item.occasion.toLowerCase().includes(q) ||
        item.context.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, category]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const handleCopy = async (item: QuoteEntry) => {
    const payload = `“${item.text}” — Muhammad Ali Jinnah (${item.date}, ${item.occasion}) [Ref: ${item.sourceId}]`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedId(item.id);
      notify('Quotation copied with historical citation.');
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      notify('Unable to access clipboard automatically.');
    }
  };

  const handleShare = async (item: QuoteEntry) => {
    const text = `“${item.text}” — Muhammad Ali Jinnah (${item.date})`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Quaid Archive — Verified Quotation', text, url: window.location.href });
        return;
      } catch {
        // User cancelled or Web Share unavailable; fall back to copy.
      }
    }
    await handleCopy(item);
  };

  return (
    <div>
      <PageHero
        eyebrow="Verified Quotations"
        title="Quotes & Sayings"
        subtitle="Only quotations supported by credible primary transcripts, broadcasts, or documented associate records are published here—complete with occasion, date, and source ID."
        meta={`${filtered.length} Verified Entries`}
      />

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="mb-10 rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-6 shadow-sm">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7D42]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search verified quotations, occasions, or themes..."
              aria-label="Search quotations"
              className="w-full rounded-sm border border-[#10291F]/20 bg-[#FBF9F4] py-3 pl-10 pr-4 text-sm text-[#101813] placeholder:text-[#101813]/45 focus:border-[#C5A15B] focus:outline-none"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  category === cat
                    ? 'border-[#10291F] bg-[#10291F] text-[#F5F1E8]'
                    : 'border-[#10291F]/15 bg-[#FBF9F4] text-[#10291F] hover:border-[#C5A15B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-sm border border-[#C5A15B]/30 bg-[#FFFFFF] p-7 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <QuoteIcon className="h-6 w-6 text-[#C5A15B]" aria-hidden="true" />
                  <span className="rounded-sm bg-[#C5A15B]/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#10291F]">
                    {item.category}
                  </span>
                </div>

                <blockquote className="mt-5 font-display text-2xl italic leading-relaxed text-[#10291F]">
                  “{item.text}”
                </blockquote>

                <div className="mt-5 space-y-1 text-xs leading-relaxed text-[#101813]/72">
                  <div className="font-semibold text-[#9B7D42]">{item.date}</div>
                  <div className="font-medium text-[#10291F]">{item.occasion}</div>
                  <p className="pt-1">{item.context}</p>
                  <p className="pt-1 text-[11px] italic text-[#101813]/55">
                    {item.verificationNote}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#10291F]/10 pt-4">
                <SourceBadge ids={[item.sourceId]} />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#10291F]/20 px-3 py-1.5 text-xs font-medium text-[#10291F] transition-colors hover:border-[#10291F] hover:bg-[#10291F] hover:text-[#F5F1E8]"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare(item)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#C5A15B]/55 px-3 py-1.5 text-xs font-medium text-[#10291F] transition-colors hover:bg-[#C5A15B]/20"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 rounded-sm border border-[#C5A15B] bg-[#10291F] px-4 py-3 text-xs font-medium text-[#F5F1E8] shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
