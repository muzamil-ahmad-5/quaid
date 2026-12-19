import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PageHero, usePageTitle } from '../components/PageHero';
import { SourceBadge } from '../components/SourceBadge';
import { GALLERY_PHOTOS } from '../data/gallery';
import type { GalleryCategory } from '../types';

const CATEGORIES: Array<'All' | GalleryCategory> = [
  'All',
  'Early Life',
  'London',
  'Political Career',
  'Pakistan Movement',
  'Independence',
  'Constituent Assembly',
  'Final Years',
];

export function GalleryPage() {
  usePageTitle(
    'Historical Photo Gallery',
    'Authentic public-domain archival photographs of Quaid-e-Azam Muhammad Ali Jinnah with full historical dates, captions, and Wikimedia Commons / IWM attributions.'
  );

  const [category, setCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (category === 'All' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === category)),
    [category]
  );

  const activePhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    if (lightboxIndex !== null) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, filtered.length]);

  return (
    <div>
      <PageHero
        eyebrow="Authentic Archival Photography"
        title="Historical Photo Gallery"
        subtitle="Every image in this gallery is a verified public-domain historical photograph—never an AI-generated illustration—accompanied by exact attribution, license, and date."
        meta={`${filtered.length} Archival Plates · Keyboard-Accessible Lightbox`}
      />

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setLightboxIndex(null);
                }}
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

          <p className="text-xs text-[#101813]/60">
            All 12 plates are locally hosted verified photographs with full provenance and licensing.
          </p>
        </div>

        <motion.div layout className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((photo, index) => (
              <motion.figure
                layout
                key={photo.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="group flex flex-col overflow-hidden rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] shadow-sm transition-shadow hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#0B1D16] p-2.5 text-left focus-visible:outline-[#C5A15B]"
                  aria-label={`Open full view of ${photo.title}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="archival-photo max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 rounded-sm bg-[#0B1D16]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D9BE83] transition-transform duration-300 group-hover:-translate-y-0.5">
                    Inspect Plate
                  </span>
                </button>

                <figcaption className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9B7D42]">
                      <span>{photo.date}</span>
                      <span className="text-[#10291F]/55">{photo.category}</span>
                    </div>
                    <h2 className="mt-2 font-serif text-xl font-medium leading-snug text-[#10291F]">
                      {photo.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#101813]/72">
                      {photo.caption}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#10291F]/10 pt-4">
                    <span className="text-[11px] text-[#101813]/55">{photo.license}</span>
                    <SourceBadge ids={[photo.sourceId]} />
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1D16]/94 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[#C5A15B]/45 bg-[#10291F] shadow-2xl lg:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative flex flex-1 items-center justify-center bg-[#0B1D16] p-4">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[60vh] w-auto rounded-sm object-contain lg:max-h-[80vh]"
                />

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                      }
                      aria-label="Previous photograph"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[#C5A15B]/45 bg-[#10291F]/85 p-2.5 text-[#F5F1E8] hover:bg-[#C5A15B] hover:text-[#10291F]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                      aria-label="Next photograph"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[#C5A15B]/45 bg-[#10291F]/85 p-2.5 text-[#F5F1E8] hover:bg-[#C5A15B] hover:text-[#10291F]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex w-full flex-col justify-between p-6 text-[#F5F1E8] lg:w-96 lg:p-8">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9BE83]">
                      Plate {lightboxIndex + 1} of {filtered.length} · {activePhoto.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      aria-label="Close lightbox"
                      className="rounded-sm border border-[#C5A15B]/35 p-1.5 text-[#F5F1E8] hover:bg-[#173A2C]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <h2 id="lightbox-title" className="mt-4 font-serif text-2xl text-[#FFFFFF]">
                    {activePhoto.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5F1E8]/80">
                    {activePhoto.caption}
                  </p>

                  <div className="mt-6 space-y-2 border-t border-[#C5A15B]/25 pt-5 text-xs text-[#F5F1E8]/70">
                    <div>
                      <span className="font-semibold text-[#D9BE83]">Attribution: </span>
                      {activePhoto.attribution}
                    </div>
                    <div>
                      <span className="font-semibold text-[#D9BE83]">License: </span>
                      {activePhoto.license}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={activePhoto.commonsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C5A15B] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#10291F] hover:bg-[#D9BE83]"
                  >
                    <span>View Archival File Record</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <p className="text-center text-[11px] text-[#F5F1E8]/45">
                    Use ← / → arrow keys to navigate · Esc to close
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
