import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Calendar, Clock, MapPin, X } from 'lucide-react';
import { PageHero, usePageTitle } from '../components/PageHero';
import { SourceBadge } from '../components/SourceBadge';
import { SPEECHES } from '../data/speeches';
import type { SpeechCategory, SpeechEntry } from '../types';

const CATEGORIES: Array<'All' | SpeechCategory> = [
  'All',
  'Constituent Assembly',
  'Pakistan Movement',
  'Muslim League',
  'Education',
  'Nation-Building',
  'Constitutionalism',
];

export function SpeechesPage() {
  usePageTitle(
    'Speeches & Addresses',
    'Verified historical transcripts and excerpts of Quaid-e-Azam Muhammad Ali Jinnah’s most important speeches, including his 11 August 1947 Constituent Assembly address.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<'All' | SpeechCategory>('All');
  const [activeSpeech, setActiveSpeech] = useState<SpeechEntry | null>(null);

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      const match = SPEECHES.find((s) => s.id === id);
      if (match) setActiveSpeech(match);
    }
  }, [searchParams]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeReader();
    };
    if (activeSpeech) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeSpeech]);

  const filtered = useMemo(
    () => (category === 'All' ? SPEECHES : SPEECHES.filter((s) => s.category === category)),
    [category]
  );

  const openReader = (speech: SpeechEntry) => {
    setActiveSpeech(speech);
    setSearchParams({ id: speech.id });
  };

  const closeReader = () => {
    setActiveSpeech(null);
    setSearchParams({});
  };

  return (
    <div>
      <PageHero
        eyebrow="Historical Speech Library"
        title="Speeches & Addresses"
        subtitle="Verified excerpts and archival records from the Constituent Assembly, All-India Muslim League, State Bank of Pakistan, universities, and international broadcasts. No transcript is invented."
        meta="11 Verified Addresses · Institutional Links Included"
      />

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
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

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((speech) => (
            <article
              key={speech.id}
              className="flex flex-col justify-between rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-7 shadow-sm transition-all hover:border-[#C5A15B] hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-[0.16em] text-[#9B7D42]">
                    {speech.date}
                  </span>
                  <span className="rounded-sm bg-[#10291F]/8 px-2.5 py-0.5 font-medium text-[#10291F]">
                    {speech.category}
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#10291F]">
                  {speech.title}
                </h2>

                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#101813]/60">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {speech.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {speech.readingTime}
                  </span>
                </div>

                <blockquote className="mt-5 border-l-2 border-[#C5A15B] pl-4 font-display text-lg italic leading-relaxed text-[#101813]/85">
                  {speech.excerpt[0]}
                </blockquote>

                <p className="mt-4 text-sm leading-relaxed text-[#101813]/72">
                  {speech.background}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#10291F]/10 pt-5">
                <SourceBadge ids={speech.sourceIds} />
                <button
                  type="button"
                  onClick={() => openReader(speech)}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#10291F] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F1E8] transition-colors hover:bg-[#173A2C]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read Entry</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* READING MODAL */}
      <AnimatePresence>
        {activeSpeech && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1D16]/80 p-4 backdrop-blur-sm sm:p-6"
            onClick={closeReader}
            role="dialog"
            aria-modal="true"
            aria-labelledby="speech-reader-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[#C5A15B]/45 bg-[#FBF9F4] shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#10291F]/12 bg-[#10291F] px-6 py-5 text-[#F5F1E8] sm:px-8">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#D9BE83]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {activeSpeech.date}
                    </span>
                    <span>·</span>
                    <span>{activeSpeech.location}</span>
                  </div>
                  <h2
                    id="speech-reader-title"
                    className="mt-1.5 font-serif text-2xl font-medium text-[#FFFFFF] sm:text-3xl"
                  >
                    {activeSpeech.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeReader}
                  aria-label="Close speech reader"
                  className="rounded-sm border border-[#C5A15B]/40 p-2 text-[#F5F1E8] hover:bg-[#173A2C]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#9B7D42]">
                    Occasion & Historical Background
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#10291F]">
                    {activeSpeech.occasion}
                  </p>
                  <p className="mt-2.5 text-[15px] leading-[1.78] text-[#101813]/82">
                    {activeSpeech.background}
                  </p>
                </div>

                <div className="rounded-sm border border-[#C5A15B]/40 bg-[#FFFFFF] p-6">
                  <div className="mb-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9B7D42]">
                    <span>Verified Archival Excerpt</span>
                    <span className="rounded-sm bg-[#10291F] px-2 py-0.5 text-[10px] text-[#D9BE83]">
                      {activeSpeech.isVerbatim ? 'Verbatim Record' : 'Paraphrased Summary'}
                    </span>
                  </div>
                  <div className="space-y-4">
                    {activeSpeech.excerpt.map((para, i) => (
                      <blockquote
                        key={i}
                        className="border-l-2 border-[#C5A15B] pl-4 font-display text-xl italic leading-relaxed text-[#10291F]"
                      >
                        {para}
                      </blockquote>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#9B7D42]">
                    Historical Significance
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.78] text-[#101813]/82">
                    {activeSpeech.significance}
                  </p>
                </div>

                <div className="flex flex-col gap-4 border-t border-[#10291F]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#101813]/50">
                      Source Institution
                    </div>
                    <div className="text-sm font-medium text-[#10291F]">
                      {activeSpeech.sourceInstitution}
                    </div>
                    <SourceBadge ids={activeSpeech.sourceIds} className="mt-2" />
                  </div>
                  <a
                    href={activeSpeech.originalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#10291F] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#10291F] transition-colors hover:bg-[#10291F] hover:text-[#F5F1E8]"
                  >
                    <span>Open Original Source</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
