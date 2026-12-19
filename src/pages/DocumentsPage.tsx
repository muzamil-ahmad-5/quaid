import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Download, FileText, Search } from 'lucide-react';
import { PageHero, usePageTitle } from '../components/PageHero';
import { SourceBadge } from '../components/SourceBadge';
import { ARCHIVE_DOCUMENTS, FOURTEEN_POINTS } from '../data/documents';
import type { ArchiveDocument, DocumentCategory } from '../types';

const CATEGORIES: Array<'All' | DocumentCategory> = [
  'All',
  'Constituent Assembly',
  'Political Correspondence',
  'Historical Letters',
  'Pakistan Movement',
  'Official Publications',
  'Historical Speeches',
];

function downloadCitationSheet(doc: ArchiveDocument) {
  const content = [
    'QUAID ARCHIVE — ARCHIVAL DOCUMENT RECORD',
    '========================================',
    `Reference Code : ${doc.refCode}`,
    `Title          : ${doc.title}`,
    `Date           : ${doc.date}`,
    `Category       : ${doc.category}`,
    `Institution    : ${doc.institution}`,
    '',
    'Description:',
    doc.description,
    '',
    'Historical Significance:',
    doc.significance,
    '',
    'Formatted Citation:',
    doc.citationText,
    '',
    `Original Institutional URL: ${doc.originalUrl}`,
    `Source IDs: ${doc.sourceIds.join(', ')}`,
    '',
    'Note: External original documents remain hosted by their respective custodial institutions.',
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${doc.refCode}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export function DocumentsPage() {
  usePageTitle(
    'Historical Document Archive',
    'Digital catalog of primary letters, Constituent Assembly records, official publications, and Pakistan Movement documents linked directly to custodial archives.'
  );

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | DocumentCategory>('All');
  const [showFourteenPoints, setShowFourteenPoints] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHIVE_DOCUMENTS.filter((doc) => {
      const matchCat = category === 'All' || doc.category === category;
      const matchQ =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.refCode.toLowerCase().includes(q) ||
        doc.institution.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, category]);

  return (
    <div>
      <PageHero
        eyebrow="Digital Document Library"
        title="Historical Document Archive"
        subtitle="Browse curated catalog records for primary correspondence, Constituent Assembly proceedings, and official publications—linking directly to custodial institutions without claiming ownership of restricted scans."
        meta={`${filtered.length} Catalog Records · Downloadable Citation Sheets`}
      />

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="mb-10 rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-6 shadow-sm">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B7D42]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by document title, archive code, or institution..."
              aria-label="Search historical documents"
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

        {/* FEATURED CONSTITUTIONAL CHARTER: FOURTEEN POINTS (1929) */}
        <div className="mb-10 overflow-hidden rounded-sm border border-[#C5A15B]/45 bg-[#FFFFFF] shadow-sm">
          <button
            type="button"
            onClick={() => setShowFourteenPoints((v) => !v)}
            aria-expanded={showFourteenPoints}
            className="flex w-full items-center justify-between gap-4 bg-[#10291F] px-6 py-5 text-left text-[#F5F1E8] transition-colors hover:bg-[#173A2C]"
          >
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9BE83]">
                Featured Primary Charter · 28 March 1929 · Delhi
              </div>
              <h2 className="mt-1 font-serif text-2xl font-medium text-[#FFFFFF]">
                The Fourteen Points of Muhammad Ali Jinnah
              </h2>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-[#D9BE83] transition-transform duration-200 ${
                showFourteenPoints ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {showFourteenPoints && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28 }}
                className="overflow-hidden"
              >
                <div className="p-6 sm:p-8">
                  <p className="mb-6 text-sm leading-relaxed text-[#101813]/75">
                    Summary of the fourteen constitutional safeguards presented to the All-India
                    Muslim League Council in Delhi on 28 March 1929 following the 1928 Nehru Report.
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {FOURTEEN_POINTS.map((pt) => (
                      <div
                        key={pt.number}
                        className="rounded-sm border border-[#10291F]/10 bg-[#FBF9F4] p-4"
                      >
                        <div className="flex items-baseline gap-2">
                          <span className="font-serif text-lg font-semibold text-[#9B7D42]">
                            {String(pt.number).padStart(2, '0')}
                          </span>
                          <h3 className="font-serif text-base font-medium text-[#10291F]">
                            {pt.title}
                          </h3>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#101813]/75">
                          {pt.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#10291F]/10 pt-4">
                    <SourceBadge ids={['TIME-001']} />
                    <span className="text-[11px] text-[#101813]/55">
                      Concise archival summary · Full primary text archived at constitutionofindia.net
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col justify-between rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-6 shadow-sm transition-colors hover:border-[#C5A15B]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#10291F] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#D9BE83]">
                    <FileText className="h-3 w-3" />
                    {doc.refCode}
                  </span>
                  <span className="text-[11px] font-medium text-[#9B7D42]">{doc.date}</span>
                </div>

                <h2 className="mt-4 font-serif text-xl font-medium leading-snug text-[#10291F]">
                  {doc.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#101813]/55">{doc.institution}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#101813]/78">{doc.description}</p>
                <p className="mt-3 border-l-2 border-[#C5A15B]/60 pl-3 text-xs italic leading-relaxed text-[#101813]/68">
                  {doc.significance}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-[#10291F]/10 pt-4">
                <SourceBadge ids={doc.sourceIds} />
                <div className="flex flex-wrap gap-2">
                  <a
                    href={doc.originalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#10291F] px-3 py-2 text-xs font-semibold text-[#F5F1E8] hover:bg-[#173A2C]"
                  >
                    <span>Source Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => downloadCitationSheet(doc)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#C5A15B]/60 px-3 py-2 text-xs font-medium text-[#10291F] hover:bg-[#C5A15B]/15"
                    title="Download plain-text archival citation sheet"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Citation</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
