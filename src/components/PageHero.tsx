import { useEffect } from 'react';
import { motion } from 'framer-motion';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  meta?: string;
}

export function PageHero({ eyebrow, title, subtitle, meta }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#10291F] pt-32 pb-18 text-[#F5F1E8] sm:pt-36 sm:pb-22">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, #C5A15B 0%, transparent 45%), radial-gradient(circle at 85% 75%, #C5A15B 0%, transparent 40%)',
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C5A15B]/60 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#D9BE83]">
            <span className="h-px w-8 bg-[#C5A15B]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#F5F1E8]/80 sm:text-lg">
            {subtitle}
          </p>
          {meta && (
            <p className="mt-6 inline-block border-l-2 border-[#C5A15B] pl-3 text-xs font-medium uppercase tracking-[0.18em] text-[#D9BE83]">
              {meta}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export function usePageTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} | QUAID ARCHIVE`;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
  }, [title, description]);
}
