import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[#C5A15B]/30 bg-[#0B1D16] text-[#F5F1E8]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <img src="/favicon.svg" alt="" className="h-10 w-10 rounded-sm" />
              <div>
                <div className="font-serif text-xl font-semibold tracking-[0.14em] text-[#FFFFFF]">
                  QUAID ARCHIVE
                </div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#C5A15B]">
                  Digital Historical Museum
                </div>
              </div>
            </Link>
            <p className="mt-5 max-w-md font-display text-xl italic leading-relaxed text-[#D9BE83]">
              “Discover the Man. Understand the Vision. Preserve the Legacy.”
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F5F1E8]/70">
              A source-verified educational archive commemorating the 150th birth anniversary of
              Quaid-e-Azam Muhammad Ali Jinnah (1876–1948), built for the Coding Hawks competition:
              <span className="text-[#F5F1E8]"> BUILD FOR QUAID</span>.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A15B]">
                Exhibitions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F5F1E8]/75">
                <li><Link to="/biography" className="hover:text-[#FFFFFF]">Complete Biography</Link></li>
                <li><Link to="/timeline" className="hover:text-[#FFFFFF]">Interactive Timeline</Link></li>
                <li><Link to="/speeches" className="hover:text-[#FFFFFF]">Speeches & Addresses</Link></li>
                <li><Link to="/quotes" className="hover:text-[#FFFFFF]">Quotes & Sayings</Link></li>
                <li><Link to="/vision" className="hover:text-[#FFFFFF]">Vision for Pakistan</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A15B]">
                Archives
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F5F1E8]/75">
                <li><Link to="/gallery" className="hover:text-[#FFFFFF]">Historical Photo Gallery</Link></li>
                <li><Link to="/documents" className="hover:text-[#FFFFFF]">Document Archive</Link></li>
                <li><Link to="/sources" className="hover:text-[#FFFFFF]">Sources & References</Link></li>
                <li><Link to="/learn" className="hover:text-[#FFFFFF]">Learn & Quiz</Link></li>
                <li><Link to="/search" className="hover:text-[#FFFFFF]">Global Search</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A15B]">
                Primary Institutions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F5F1E8]/75">
                <li>
                  <a
                    href="https://www.na.gov.pk/en/content.php?id=74"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#FFFFFF]"
                  >
                    National Assembly <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.archives.gov.pk/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#FFFFFF]"
                  >
                    National Archives <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.sbp.org.pk/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#FFFFFF]"
                  >
                    State Bank of Pakistan <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#FFFFFF]">
                    Research Methodology
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="museum-rule my-10" />

        <div className="flex flex-col gap-4 text-xs text-[#F5F1E8]/65 sm:flex-row sm:items-center sm:justify-between">
          <div>
            Created and Developed by <span className="font-semibold text-[#D9BE83]">Muzamil Ahmad</span>
            <span className="mx-2 text-[#C5A15B]/50">|</span>
            Coding Hawks — BUILD FOR QUAID
          </div>
          <div className="font-serif tracking-[0.16em] text-[#D9BE83]">
            BUILD FOR QUAID · BUILD FOR PAKISTAN · PRESERVE THE LEGACY
          </div>
        </div>
      </div>
    </footer>
  );
}
