import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { PageHero, usePageTitle } from '../components/PageHero';
import { SourceBadge } from '../components/SourceBadge';
import { MUSEUM_EASE } from '../components/MuseumMotion';
import { TIMELINE_EVENTS } from '../data/timeline';
import type { TimelineCategory, TimelineEvent } from '../types';

const ERAS: Array<'All' | TimelineEvent['era']> = [
  'All',
  '1876–1905',
  '1906–1928',
  '1929–1939',
  '1940–1946',
  '1947–1948',
];

const CATEGORIES: Array<'All' | TimelineCategory> = [
  'All',
  'Early Life',
  'Education',
  'Legal & Politics',
  'Pakistan Movement',
  'Independence',
  'Nation-Building',
];

export function TimelinePage() {
  usePageTitle(
    'Interactive Timeline (1876–1948)',
    'Chronological interactive timeline documenting Muhammad Ali Jinnah’s life, legal career, Pakistan Movement, Independence, and nation-building.'
  );

  const [selectedEra, setSelectedEra] = useState<'All' | TimelineEvent['era']>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | TimelineCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>('tl-1940');
  const spineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: spineProgress } = useScroll({
    target: spineRef,
    offset: ['start 75%', 'end 35%'],
  });
  const spineScaleY = useSpring(spineProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

  const filtered = useMemo(() => {
    return TIMELINE_EVENTS.filter((event) => {
      const matchEra = selectedEra === 'All' || event.era === selectedEra;
      const matchCategory = selectedCategory === 'All' || event.category === selectedCategory;
      return matchEra && matchCategory;
    });
  }, [selectedEra, selectedCategory]);

  return (
    <div>
      <PageHero
        eyebrow="Interactive Chronology"
        title="Timeline: 1876 — 1948"
        subtitle="Filter by era or historical domain, and expand any milestone to inspect verified details, photographs, and institutional source references."
        meta={`${filtered.length} of ${TIMELINE_EVENTS.length} Milestones Displayed`}
      />

      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-10">
        {/* FILTERS */}
        <div className="rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-6 shadow-sm">
          <div>
            <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9B7D42]">
              Filter by Era
            </div>
            <div className="flex flex-wrap gap-2">
              {ERAS.map((era) => (
                <button
                  key={era}
                  type="button"
                  onClick={() => setSelectedEra(era)}
                  className={`rounded-sm border px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                    selectedEra === era
                      ? 'border-[#10291F] bg-[#10291F] text-[#F5F1E8]'
                      : 'border-[#10291F]/15 bg-[#FBF9F4] text-[#10291F] hover:border-[#C5A15B]'
                  }`}
                >
                  {era}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-[#10291F]/10 pt-5">
            <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9B7D42]">
              Filter by Category
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-sm border px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                    selectedCategory === cat
                      ? 'border-[#C5A15B] bg-[#C5A15B] text-[#10291F]'
                      : 'border-[#10291F]/15 bg-[#FBF9F4] text-[#101813]/80 hover:border-[#C5A15B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CHRONOLOGICAL LIST */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-12 text-center">
            <p className="font-serif text-xl text-[#10291F]">
              No timeline events match both filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedEra('All');
                setSelectedCategory('All');
              }}
              className="mt-4 rounded-sm bg-[#10291F] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F1E8]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div ref={spineRef} className="relative mt-12 pl-6 sm:pl-10">
            <div
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2px] bg-[#C5A15B]/20"
              aria-hidden="true"
            />
            <motion.div
              style={{ scaleY: spineScaleY }}
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-[#D9BE83] via-[#C5A15B] to-[#9B7D42]"
              aria-hidden="true"
            />
            {filtered.map((event, idx) => {
              const isOpen = expandedId === event.id;
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.03, 0.18), ease: MUSEUM_EASE }}
                  className="relative pb-8 last:pb-0"
                >
                  <span
                    className={`absolute -left-[31px] top-6 h-4 w-4 rounded-full border-2 border-[#C5A15B] transition-all duration-300 sm:-left-[47px] ${
                      isOpen ? 'scale-110 bg-[#C5A15B] shadow-[0_0_0_4px_rgba(197,161,91,0.25)]' : 'bg-[#F5F1E8]'
                    }`}
                    aria-hidden="true"
                  />

                  <article className="overflow-hidden rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] shadow-sm transition-colors hover:border-[#C5A15B]">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : event.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 text-xs">
                          <span className="font-serif text-xl font-semibold text-[#9B7D42]">
                            {event.dateLabel}
                          </span>
                          <span className="rounded-sm bg-[#10291F]/8 px-2 py-0.5 font-medium text-[#10291F]">
                            {event.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#101813]/60">
                            <MapPin className="h-3.5 w-3.5" />
                            {event.location}
                          </span>
                        </div>
                        <h3 className="mt-2 font-serif text-2xl font-medium text-[#10291F]">
                          {event.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#101813]/75">
                          {event.summary}
                        </p>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-[#9B7D42] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#10291F]/10 bg-[#FBF9F4] p-6">
                            <div
                              className={`grid gap-6 ${
                                event.image ? 'md:grid-cols-12' : 'grid-cols-1'
                              }`}
                            >
                              <div className={event.image ? 'md:col-span-7' : ''}>
                                <p className="text-[15px] leading-[1.78] text-[#101813]/85">
                                  {event.details}
                                </p>
                                <div className="mt-5">
                                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#101813]/50">
                                    Verified Source References
                                  </div>
                                  <SourceBadge ids={event.sourceIds} />
                                </div>
                              </div>

                              {event.image && (
                                <figure className="md:col-span-5">
                                  <div className="flex items-center justify-center overflow-hidden rounded-sm border border-[#C5A15B]/35 bg-[#0B1D16] p-2">
                                    <img
                                      src={event.image}
                                      alt={event.imageCaption || event.title}
                                      loading="lazy"
                                      className="archival-photo max-h-[380px] w-auto max-w-full object-contain"
                                    />
                                  </div>
                                  {event.imageCaption && (
                                    <figcaption className="mt-2 text-xs text-[#101813]/65">
                                      {event.imageCaption}
                                    </figcaption>
                                  )}
                                </figure>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
