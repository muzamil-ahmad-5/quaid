import { Link } from 'react-router-dom';
import { Award, BookCheck, ShieldCheck, User } from 'lucide-react';
import { PageHero, usePageTitle } from '../components/PageHero';

const METHODOLOGY_STEPS = [
  'Primary government and legislative repositories prioritized (National Assembly of Pakistan, National Archives of Pakistan, State Bank of Pakistan, PID, DOAM).',
  'Exact institutional dates verified against archival registries such as Lincoln’s Inn (admitted 5 June 1893; called to the Bar 29 April 1896) and Sindh Madressatul Islam (4 July 1887–30 January 1892).',
  'Zero fabricated transcripts or apocryphal quotes. Every published quotation carries a verifiable date, occasion, and unique citation ID.',
  'Clear editorial separation between verified historical statements and modern interpretive summaries.',
  'Authentic public-domain photography only—every image is downloaded locally from Wikimedia Commons / Imperial War Museum with full license and attribution. No AI-generated imagery is presented as archival photography.',
];

export function AboutPage() {
  usePageTitle(
    'About & Research Methodology',
    'Learn about Quaid Archive, its historical verification standards, Coding Hawks BUILD FOR QUAID competition entry, and creator Muzamil Ahmad.'
  );

  return (
    <div>
      <PageHero
        eyebrow="About the Digital Museum"
        title="Preserving History with Integrity"
        subtitle="Built to honor the 150th birth anniversary of Quaid-e-Azam Muhammad Ali Jinnah (1876–2026) for the Coding Hawks competition: BUILD FOR QUAID — THE ULTIMATE QUAID WEBSITE CHALLENGE."
        meta="Created & Developed by Muzamil Ahmad"
      />

      <section className="mx-auto max-w-5xl space-y-10 px-6 py-14 lg:px-10">
        {/* CREATOR CREDIT */}
        <div className="rounded-sm border border-[#C5A15B]/45 bg-[#10291F] p-8 text-[#F5F1E8] sm:p-10">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#D9BE83]">
            <User className="h-4 w-4" />
            <span>Creator & Lead Developer</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl font-medium text-[#FFFFFF] sm:text-4xl">
            Created and Developed by Muzamil Ahmad
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F5F1E8]/80">
            Designed as a static-first international digital historical museum serving students,
            educators, researchers, and citizens seeking an accurate, calm, and deeply sourced
            encounter with the life and constitutional vision of Pakistan’s founder.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#D9BE83]">
            <span className="rounded-sm border border-[#C5A15B]/45 px-3 py-1.5">
              Competition: Coding Hawks — BUILD FOR QUAID
            </span>
            <span className="rounded-sm border border-[#C5A15B]/45 px-3 py-1.5">
              150th Birth Anniversary · 1876–2026
            </span>
          </div>
        </div>

        {/* RESEARCH METHODOLOGY */}
        <div className="rounded-sm border border-[#10291F]/12 bg-[#FFFFFF] p-8 shadow-sm sm:p-10">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#9B7D42]">
            <ShieldCheck className="h-4 w-4" />
            <span>Historical Research Standards</span>
          </div>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#10291F]">
            Verification Methodology
          </h2>
          <ul className="mt-6 space-y-4">
            {METHODOLOGY_STEPS.map((step, i) => (
              <li key={i} className="flex gap-3.5 text-[15px] leading-relaxed text-[#101813]/82">
                <BookCheck className="mt-1 h-5 w-5 shrink-0 text-[#9B7D42]" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Link
              to="/sources"
              className="inline-flex items-center gap-2 rounded-sm bg-[#10291F] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F1E8] hover:bg-[#173A2C]"
            >
              Inspect Full Reference Library ({27} Sources)
            </Link>
          </div>
        </div>

        {/* COMPETITION CRITERIA */}
        <div className="rounded-sm border border-[#10291F]/12 bg-[#FBF9F4] p-8 sm:p-10">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#9B7D42]">
            <Award className="h-4 w-4" />
            <span>Archival Design Pillars</span>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {[
              { score: '30 Marks', title: 'Accuracy of Facts & Sources', desc: 'Unique citation IDs, primary government records, verified dates, and attributed public-domain photographs.' },
              { score: '25 Marks', title: 'Relevance to Quaid’s Vision', desc: 'Dedicated coverage of Education, Unity, Faith, Discipline, Democracy, Constitutionalism, Equal Citizenship, and Development.' },
              { score: '25 Marks', title: 'Creativity & Presentation', desc: 'Editorial museum typography, forest-green & antique-gold palette, interactive timeline, reading modals, and lightbox.' },
              { score: '20 Marks', title: 'Ease of Use & Accessibility', desc: 'Responsive layouts, keyboard navigation, high contrast, semantic HTML, global Fuse.js search, and clear hierarchy.' },
            ].map((item) => (
              <div key={item.title} className="rounded-sm border border-[#10291F]/10 bg-[#FFFFFF] p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9B7D42]">
                  {item.score}
                </div>
                <h3 className="mt-1 font-serif text-xl text-[#10291F]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#101813]/72">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center font-serif text-lg tracking-[0.18em] text-[#10291F]">
          BUILD FOR QUAID · BUILD FOR PAKISTAN · PRESERVE THE LEGACY
        </p>
      </section>
    </div>
  );
}
