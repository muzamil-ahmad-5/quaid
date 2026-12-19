import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Info } from 'lucide-react';
import { PageHero, usePageTitle } from '../components/PageHero';
import { SourceBadge } from '../components/SourceBadge';
import { VISION_PILLARS } from '../data/vision';

export function VisionPage() {
  usePageTitle(
    'Vision for Pakistan',
    'Eight foundational pillars of Quaid-e-Azam Muhammad Ali Jinnah’s vision: Education, Unity, Faith, Discipline, Democracy, Constitutionalism, Equal Citizenship, and National Development.'
  );

  return (
    <div>
      <PageHero
        eyebrow="Founding Philosophy"
        title="Vision for Pakistan"
        subtitle="Explore eight enduring principles documented in Jinnah’s speeches and addresses—carefully distinguishing his exact historical statements from contextual editorial analysis."
        meta="8 Pillars · Education · Unity · Faith · Discipline · Democracy"
      />

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        {/* Quick Jump Index */}
        <div className="mb-12 flex flex-wrap gap-2">
          {VISION_PILLARS.map((pillar, i) => (
            <a
              key={pillar.id}
              href={`#${pillar.id}`}
              className="inline-flex items-center gap-2 rounded-sm border border-[#10291F]/15 bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#10291F] transition-colors hover:border-[#C5A15B] hover:bg-[#10291F] hover:text-[#F5F1E8]"
            >
              <span className="text-[#9B7D42]">0{i + 1}</span>
              <span>{pillar.title}</span>
            </a>
          ))}
        </div>

        <div className="space-y-10">
          {VISION_PILLARS.map((pillar, i) => (
            <motion.article
              key={pillar.id}
              id={pillar.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5 }}
              className="scroll-mt-28 rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-7 shadow-sm sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9B7D42]">
                    <span>Pillar 0{i + 1}</span>
                    <span className="h-px w-8 bg-[#C5A15B]" aria-hidden="true" />
                    <span>{pillar.subtitle}</span>
                  </div>
                  <h2 className="mt-3 font-serif text-3xl font-medium text-[#10291F] sm:text-4xl">
                    {pillar.title}
                  </h2>
                  <p className="mt-4 font-display text-xl italic leading-relaxed text-[#10291F]/85">
                    {pillar.summary}
                  </p>
                  <div className="mt-5 space-y-3.5 text-[15.5px] leading-[1.78] text-[#101813]/82">
                    {pillar.explanation.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                  {pillar.verifiedQuote && (
                    <div className="rounded-sm border border-[#C5A15B]/45 bg-[#10291F] p-6 text-[#F5F1E8]">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9BE83]">
                        Verified Quotation · {pillar.verifiedQuote.date}
                      </div>
                      <blockquote className="mt-3 font-display text-xl italic leading-relaxed text-[#FFFFFF]">
                        “{pillar.verifiedQuote.text}”
                      </blockquote>
                      <div className="mt-4">
                        <Link
                          to={`/sources#${pillar.verifiedQuote.sourceId}`}
                          className="text-xs font-medium text-[#D9BE83] underline underline-offset-4 hover:text-[#FFFFFF]"
                        >
                          Source: {pillar.verifiedQuote.sourceId}
                        </Link>
                      </div>
                    </div>
                  )}

                  <div className="rounded-sm border border-[#10291F]/12 bg-[#FBF9F4] p-5">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9B7D42]">
                      Historical Context
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#101813]/78">
                      {pillar.historicalContext}
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-sm bg-[#C5A15B]/12 px-4 py-3 text-xs leading-relaxed text-[#10291F]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9B7D42]" aria-hidden="true" />
                    <span>{pillar.interpretationNote}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#10291F]/10 pt-5">
                <SourceBadge ids={pillar.sourceIds} />
                <Link
                  to={`/speeches?id=${pillar.supportingSpeechId}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#10291F] hover:text-[#9B7D42]"
                >
                  <span>Read Supporting Speech</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
