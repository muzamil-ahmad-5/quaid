import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { PageHero, usePageTitle } from '../components/PageHero';
import { SourceBadge } from '../components/SourceBadge';
import { BIO_CHAPTERS } from '../data/biography';

export function BiographyPage() {
  usePageTitle(
    'Complete Biography (1876–1948)',
    'Twelve source-verified chapters documenting Quaid-e-Azam Muhammad Ali Jinnah from his childhood in Karachi to the founding of Pakistan.'
  );

  const [activeId, setActiveId] = useState(BIO_CHAPTERS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    for (const ch of BIO_CHAPTERS) {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <PageHero
        eyebrow="Complete Biography"
        title="Twelve Chapters of a Historic Life"
        subtitle="From Wazir Mansion in Karachi to Lincoln’s Inn, the Lucknow Pact, the Lahore Resolution, and the founding of Pakistan—written originally and cross-referenced against primary archives."
        meta="1876–1948 · ~40 Min Complete Reading · 12 Chapters"
      />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* STICKY CHAPTER NAVIGATION */}
          <aside className="lg:col-span-3" aria-label="Biography Chapters">
            <div className="rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-5 lg:sticky lg:top-28">
              <div className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9B7D42]">
                Chapter Index
              </div>
              <nav className="max-h-[70vh] space-y-1 overflow-y-auto pr-1">
                {BIO_CHAPTERS.map((chapter) => {
                  const isActive = activeId === chapter.id;
                  return (
                    <a
                      key={chapter.id}
                      href={`#${chapter.id}`}
                      onClick={() => setActiveId(chapter.id)}
                      className={`flex items-baseline gap-2.5 rounded-sm px-2.5 py-2 text-sm transition-colors ${
                        isActive
                          ? 'bg-[#10291F] font-medium text-[#F5F1E8]'
                          : 'text-[#101813]/75 hover:bg-[#F5F1E8] hover:text-[#10291F]'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-semibold ${
                          isActive ? 'text-[#D9BE83]' : 'text-[#9B7D42]'
                        }`}
                      >
                        {chapter.number}
                      </span>
                      <span className="truncate">{chapter.title}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* CHAPTER ARTICLES */}
          <div className="space-y-16 lg:col-span-9">
            {BIO_CHAPTERS.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                id={chapter.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55 }}
                className="scroll-mt-28 rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-7 shadow-sm sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#10291F]/10 pb-5">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-2xl font-medium text-[#C5A15B]">
                      {chapter.number}
                    </span>
                    <span className="h-5 w-px bg-[#10291F]/20" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9B7D42]">
                      {chapter.period}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs text-[#101813]/60">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{chapter.readingTime}</span>
                  </div>
                </div>

                <h2 className="mt-6 font-serif text-3xl font-medium text-[#10291F] sm:text-4xl">
                  {chapter.title}
                </h2>
                <p className="mt-4 font-display text-xl italic leading-relaxed text-[#10291F]/85">
                  {chapter.summary}
                </p>

                <div className="mt-8 grid gap-8 md:grid-cols-12">
                  <div className="space-y-4 text-[15.5px] leading-[1.8] text-[#101813]/82 md:col-span-7">
                    {chapter.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <figure className="md:col-span-5">
                    <div className="group flex items-center justify-center overflow-hidden rounded-sm border border-[#C5A15B]/35 bg-[#0B1D16] p-2">
                      <img
                        src={chapter.image}
                        alt={chapter.imageCaption}
                        loading="lazy"
                        className="archival-photo max-h-[400px] w-auto max-w-full object-contain"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-xs leading-relaxed text-[#101813]/65">
                      {chapter.imageCaption}
                      <span className="mt-1 block text-[11px] text-[#9B7D42]">
                        {chapter.imageAttribution}
                      </span>
                    </figcaption>
                  </figure>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-[#10291F]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="rounded-sm border-l-2 border-[#C5A15B] bg-[#FBF9F4] px-4 py-2">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B7D42]">
                      {chapter.keyFact.label}
                    </div>
                    <div className="text-sm font-medium text-[#10291F]">
                      {chapter.keyFact.value}
                    </div>
                  </div>
                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#101813]/50">
                      Supporting References
                    </span>
                    <SourceBadge ids={chapter.sourceIds} />
                  </div>
                </div>

                {idx === BIO_CHAPTERS.length - 1 && (
                  <div className="mt-8 flex flex-wrap gap-3 border-t border-[#10291F]/10 pt-6">
                    <Link
                      to="/timeline"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#10291F] px-5 py-2.5 text-sm font-semibold text-[#F5F1E8] hover:bg-[#173A2C]"
                    >
                      <span>Explore Interactive Timeline</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/learn"
                      className="inline-flex items-center gap-2 rounded-sm border border-[#C5A15B] px-5 py-2.5 text-sm font-semibold text-[#10291F] hover:bg-[#C5A15B]/15"
                    >
                      <span>Test Your Knowledge Quiz</span>
                    </Link>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
