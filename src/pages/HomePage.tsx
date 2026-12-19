import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Landmark,
  Quote as QuoteIcon,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { usePageTitle } from '../components/PageHero';
import { SectionHeader } from '../components/SectionHeader';
import { SourceBadge } from '../components/SourceBadge';
import { AnimatedCounter, MUSEUM_EASE, Reveal } from '../components/MuseumMotion';
import { TIMELINE_EVENTS } from '../data/timeline';
import { SPEECHES } from '../data/speeches';
import { QUOTES } from '../data/quotes';
import { VISION_PILLARS } from '../data/vision';
import { GALLERY_PHOTOS } from '../data/gallery';

const MILESTONES = [
  { year: '1876', label: 'Born in Karachi', desc: '25 December 1876, Wazir Mansion', sourceId: 'BIO-002' },
  { year: '1896', label: 'Called to the Bar', desc: 'Lincoln’s Inn, London · 29 April', sourceId: 'BIO-003' },
  { year: '1916', label: 'Lucknow Pact', desc: 'Historic joint constitutional accord', sourceId: 'BIO-006' },
  { year: '1929', label: 'Fourteen Points', desc: 'Constitutional charter · 28 March', sourceId: 'TIME-001' },
  { year: '1940', label: 'Lahore Resolution', desc: 'Minto Park, Lahore · 22–24 March', sourceId: 'SPEECH-002' },
  { year: '1947', label: 'Independence', desc: 'First Governor-General · 14–15 Aug', sourceId: 'SPEECH-001' },
];

const ARCHIVE_PORTALS = [
  {
    to: '/biography',
    icon: BookOpen,
    title: 'Complete Biography',
    desc: 'Twelve researched chapters from Karachi childhood to final days and enduring legacy.',
    count: '12 Chapters',
  },
  {
    to: '/timeline',
    icon: Compass,
    title: 'Interactive Timeline',
    desc: 'Chronological exploration of every milestone from 1876 to 1948 with filters and sources.',
    count: '22 Events',
  },
  {
    to: '/speeches',
    icon: Landmark,
    title: 'Speeches & Addresses',
    desc: 'Verified excerpts, context, and primary links including the 11 August 1947 address.',
    count: '11 Addresses',
  },
  {
    to: '/documents',
    icon: FileText,
    title: 'Document Archive',
    desc: 'Primary correspondence, Constituent Assembly records, and downloadable citation sheets.',
    count: '9 Collections',
  },
  {
    to: '/learn',
    icon: GraduationCap,
    title: 'Learn & Quiz',
    desc: 'Student guide to Jinnah’s leadership principles paired with an interactive knowledge quiz.',
    count: '8 Questions',
  },
  {
    to: '/sources',
    icon: ShieldCheck,
    title: 'Sources & References',
    desc: 'Unique citation IDs linking every historical claim back to institutional archives.',
    count: '27 Sources',
  },
];

export function HomePage() {
  usePageTitle(
    'QUAID ARCHIVE — The Man Behind the Nation',
    'Explore the extraordinary life, leadership, political struggle and enduring vision of Quaid-e-Azam Muhammad Ali Jinnah (1876–1948) through a source-verified digital historical museum.'
  );

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(heroScroll, [0, 1], [0, 56]);
  const portraitScale = useTransform(heroScroll, [0, 1], [1, 1.045]);
  const glowOpacity = useTransform(heroScroll, [0, 0.9], [1, 0.3]);

  const previewTimeline = TIMELINE_EVENTS.filter((e) =>
    [1876, 1896, 1916, 1929, 1940, 1947].includes(e.year)
  ).slice(0, 6);
  const featuredSpeeches = SPEECHES.slice(0, 3);
  const featuredQuotes = QUOTES.slice(0, 3);
  const previewGallery = [
    GALLERY_PHOTOS.find((p) => p.id === 'gal-wazir-mansion'),
    GALLERY_PHOTOS.find((p) => p.id === 'gal-1910-barrister'),
    GALLERY_PHOTOS.find((p) => p.id === 'gal-1940-lahore'),
    GALLERY_PHOTOS.find((p) => p.id === 'gal-mazar-e-quaid'),
  ].filter((p): p is (typeof GALLERY_PHOTOS)[number] => Boolean(p));

  return (
    <div>
      {/* CINEMATIC MUSEUM HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0B1D16] pt-24 pb-16 text-[#F5F1E8]"
      >
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: glowOpacity,
            background:
              'radial-gradient(circle at 72% 38%, rgba(197,161,91,0.18) 0%, rgba(16,41,31,0.65) 45%, rgba(11,29,22,1) 82%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C5A15B]/70 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-sm border border-[#C5A15B]/45 bg-[#C5A15B]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D9BE83]">
              <span>150th Birth Anniversary · 1876–2026</span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.04] tracking-[0.02em] text-[#FFFFFF] sm:text-6xl xl:text-[4.25rem]">
              MUHAMMAD ALI JINNAH
              <span className="mt-3 block font-display text-2xl font-normal italic tracking-normal text-[#D9BE83] sm:text-4xl xl:text-[2.65rem]">
                The Man Behind the Nation.
              </span>
            </h1>

            <p className="mt-6 text-sm font-medium uppercase tracking-[0.24em] text-[#C5A15B]">
              25 December 1876 — 11 September 1948
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5F1E8]/80 sm:text-lg">
              Explore the extraordinary life, leadership, political struggle and enduring vision of
              the founder of Pakistan through an immersive, source-verified digital historical
              archive.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/biography"
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#C5A15B] px-6 py-3.5 text-sm font-semibold tracking-[0.06em] text-[#10291F] transition-colors hover:bg-[#D9BE83]"
              >
                <span>Explore His Life</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/vision"
                className="inline-flex items-center gap-2.5 rounded-sm border border-[#C5A15B]/60 px-6 py-3.5 text-sm font-semibold tracking-[0.06em] text-[#F5F1E8] transition-colors hover:bg-[#173A2C] hover:text-[#FFFFFF]"
              >
                <span>Discover His Vision</span>
              </Link>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#C5A15B]/25 pt-6">
              <div>
                <div className="font-serif text-2xl text-[#D9BE83] sm:text-3xl">
                  <AnimatedCounter to={72} duration={1.1} />
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#F5F1E8]/65">
                  Years Chronology
                </div>
              </div>
              <div>
                <div className="font-serif text-2xl text-[#D9BE83] sm:text-3xl">
                  <AnimatedCounter to={12} duration={0.9} />
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#F5F1E8]/65">
                  Curated Chapters
                </div>
              </div>
              <div>
                <div className="font-serif text-2xl text-[#D9BE83] sm:text-3xl">
                  <AnimatedCounter to={27} duration={1.0} />
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#F5F1E8]/65">
                  Verified Sources
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: MUSEUM_EASE }}
            style={{ y: portraitY }}
            className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="group relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.0, delay: 0.3, ease: MUSEUM_EASE }}
                className="pointer-events-none absolute -inset-3 rounded-sm border border-[#C5A15B]/35"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-sm border border-[#C5A15B]/55 bg-[#10291F] shadow-2xl">
                <motion.img
                  style={{ scale: portraitScale }}
                  src="/images/jinnah-hero.jpg"
                  alt="Authentic formal studio portrait of Quaid-e-Azam Muhammad Ali Jinnah wearing a dark karakul cap, circa 1945."
                  className="archival-photo aspect-[3/4] w-full object-cover object-top"
                />
                <div className="border-t border-[#C5A15B]/30 bg-[#0B1D16]/95 px-5 py-3.5">
                  <div className="font-serif text-sm text-[#FFFFFF]">
                    Quaid-e-Azam Muhammad Ali Jinnah
                  </div>
                  <div className="mt-0.5 text-[11px] tracking-wide text-[#D9BE83]/85">
                    Formal Portrait, c. 1945 · Wikimedia Commons (Public Domain)
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TAGLINE BAND */}
      <section className="border-b border-[#10291F]/10 bg-[#FFFFFF] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-center md:flex-row md:text-left lg:px-10">
          <p className="font-display text-2xl italic text-[#10291F] sm:text-3xl">
            “Discover the Man. Understand the Vision. Preserve the Legacy.”
          </p>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9B7D42]">
            Coding Hawks · BUILD FOR QUAID
          </span>
        </div>
      </section>

      {/* KEY MILESTONES */}
      <section className="bg-[#F5F1E8] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            eyebrow="Historical Arc"
            title="Six Turning Points That Shaped a Nation"
            description="Every pivotal date in this digital museum links directly to primary archival documentation and verified institutional records."
            action={
              <Link
                to="/timeline"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#10291F] transition-colors hover:text-[#9B7D42]"
              >
                <span>Open Full Timeline (1876–1948)</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MILESTONES.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="flex flex-col justify-between rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-6 shadow-sm transition-colors hover:border-[#C5A15B]"
              >
                <div>
                  <span className="font-serif text-3xl font-medium text-[#9B7D42]">
                    {item.year}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium text-[#10291F]">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#101813]/70">{item.desc}</p>
                </div>
                <SourceBadge ids={[item.sourceId]} className="mt-5" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE TIMELINE PREVIEW */}
      <section className="bg-[#10291F] py-20 text-[#F5F1E8] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            light
            eyebrow="Chronological Journey"
            title="From Karachi Student to Father of the Nation"
            description="Trace seven decades of constitutional advocacy, parliamentary discipline, and statecraft across British India and independent Pakistan."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {previewTimeline.map((event, i) => (
              <Reveal key={event.id} delay={i * 0.06} className="h-full">
                <Link
                  to="/timeline"
                  className="group flex h-full flex-col justify-between rounded-sm border border-[#C5A15B]/25 bg-[#0B1D16]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15B] hover:bg-[#173A2C]/60"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#D9BE83]">
                      <span>{event.dateLabel}</span>
                      <span className="text-[#F5F1E8]/50">{event.category}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl text-[#FFFFFF] group-hover:text-[#D9BE83]">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#F5F1E8]/75">
                      {event.summary}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#C5A15B]">
                    <span>Inspect archival entry</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED SPEECHES */}
      <section className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            eyebrow="Primary Transcripts"
            title="Founding Speeches & Addresses"
            description="Read verified excerpts alongside historical context and direct links to the National Assembly, State Bank of Pakistan, and university archives."
            action={
              <Link
                to="/speeches"
                className="inline-flex items-center gap-2 rounded-sm border border-[#10291F]/20 px-4 py-2 text-sm font-medium text-[#10291F] transition-colors hover:border-[#10291F] hover:bg-[#10291F] hover:text-[#F5F1E8]"
              >
                <span>Browse All Speeches</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredSpeeches.map((speech) => (
              <article
                key={speech.id}
                className="flex flex-col justify-between rounded-sm border border-[#10291F]/12 bg-[#FBF9F4] p-7 transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9B7D42]">
                    <span>{speech.date}</span>
                    <span className="text-[#10291F]/50">{speech.category}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-[#10291F]">
                    {speech.title}
                  </h3>
                  <blockquote className="mt-4 border-l-2 border-[#C5A15B] pl-4 font-display text-lg italic leading-relaxed text-[#101813]/85">
                    {speech.excerpt[0]}
                  </blockquote>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#10291F]/10 pt-4">
                  <SourceBadge ids={speech.sourceIds.slice(0, 1)} />
                  <Link
                    to={`/speeches?id=${speech.id}`}
                    className="text-xs font-semibold uppercase tracking-wider text-[#10291F] hover:text-[#9B7D42]"
                  >
                    Read →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAMOUS VERIFIED QUOTATIONS */}
      <section className="bg-[#F5F1E8] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            align="center"
            eyebrow="Verified Words"
            title="Quotations Anchored in Primary Record"
            description="Every quotation published in this archive is traced to a credible historical speech, broadcast, or primary associate memoir—never fabricated."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredQuotes.map((q) => (
              <div
                key={q.id}
                className="flex flex-col justify-between rounded-sm border border-[#C5A15B]/35 bg-[#FFFFFF] p-7"
              >
                <div>
                  <QuoteIcon className="h-6 w-6 text-[#C5A15B]" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl italic leading-relaxed text-[#10291F]">
                    “{q.text}”
                  </p>
                </div>
                <div className="mt-6 border-t border-[#10291F]/10 pt-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9B7D42]">
                    {q.category} · {q.date}
                  </div>
                  <div className="mt-1 text-xs text-[#101813]/65">{q.occasion}</div>
                  <SourceBadge ids={[q.sourceId]} className="mt-3" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/quotes"
              className="inline-flex items-center gap-2 rounded-sm bg-[#10291F] px-6 py-3 text-sm font-semibold text-[#F5F1E8] transition-colors hover:bg-[#173A2C]"
            >
              <span>Explore Quotation Library</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* VISION FOR PAKISTAN */}
      <section className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            eyebrow="Founding Blueprint"
            title="His Vision for Pakistan"
            description="Eight enduring pillars drawn from Jinnah’s verified addresses on education, civic unity, constitutional rule, democracy, and equitable growth."
            action={
              <Link
                to="/vision"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#10291F] hover:text-[#9B7D42]"
              >
                <span>Explore Full Vision</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VISION_PILLARS.map((pillar, i) => (
              <Reveal key={pillar.id} delay={i * 0.05} className="h-full">
                <Link
                  to={`/vision#${pillar.id}`}
                  className="group block h-full rounded-sm border border-[#10291F]/12 bg-[#FBF9F4] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15B] hover:bg-[#10291F] hover:text-[#F5F1E8] hover:shadow-lg"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-[#9B7D42] group-hover:text-[#D9BE83]">
                    <span>0{i + 1}</span>
                    <Scale className="h-4 w-4 opacity-70 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-serif text-xl text-[#10291F] group-hover:text-[#FFFFFF]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#101813]/70 group-hover:text-[#F5F1E8]/80">
                    {pillar.subtitle}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HISTORICAL GALLERY PREVIEW */}
      <section className="bg-[#0B1D16] py-20 text-[#F5F1E8] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            light
            eyebrow="Authentic Photography"
            title="Historical Photo Gallery"
            description="Public-domain archival photographs sourced from Wikimedia Commons and the Imperial War Museum, each with full attribution and dates."
            action={
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 rounded-sm border border-[#C5A15B]/55 px-4 py-2 text-sm font-medium text-[#D9BE83] transition-colors hover:bg-[#C5A15B] hover:text-[#10291F]"
              >
                <ImageIcon className="h-4 w-4" />
                <span>Open Full Gallery</span>
              </Link>
            }
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {previewGallery.map((photo) => (
              <Link
                key={photo.id}
                to="/gallery"
                className="group overflow-hidden rounded-sm border border-[#C5A15B]/25 bg-[#10291F]"
              >
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#0B1D16] p-2">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="archival-photo max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D9BE83]">
                    {photo.date}
                  </div>
                  <h3 className="mt-1 font-serif text-base leading-snug text-[#FFFFFF]">
                    {photo.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE THE ARCHIVE */}
      <section className="bg-[#F5F1E8] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            align="center"
            eyebrow="Explore the Archive"
            title="A Living Digital Museum for Students & Researchers"
            description="Navigate twelve biographical chapters, verified transcripts, primary documents, interactive learning, and full bibliographic references."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ARCHIVE_PORTALS.map((portal, i) => {
              const Icon = portal.icon;
              return (
                <Reveal key={portal.to} delay={i * 0.05} className="h-full">
                  <Link
                    to={portal.to}
                    className="group flex h-full flex-col justify-between rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15B] hover:shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#10291F] text-[#D9BE83] transition-colors duration-300 group-hover:bg-[#C5A15B] group-hover:text-[#10291F]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9B7D42]">
                          {portal.count}
                        </span>
                      </div>
                      <h3 className="mt-5 font-serif text-xl font-medium text-[#10291F] group-hover:text-[#9B7D42]">
                        {portal.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#101813]/72">{portal.desc}</p>
                    </div>
                    <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#10291F]">
                      <span>Enter Section</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
