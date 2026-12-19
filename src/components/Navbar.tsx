import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const PRIMARY_LINKS = [
  { to: '/biography', label: 'Biography' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/speeches', label: 'Speeches' },
  { to: '/quotes', label: 'Quotes' },
  { to: '/vision', label: 'Vision' },
  { to: '/gallery', label: 'Gallery' },
];

const ARCHIVE_LINKS = [
  { to: '/documents', label: 'Document Archive', desc: 'Historical letters, records & citations' },
  { to: '/sources', label: 'Sources & References', desc: 'Verified primary institutional library' },
  { to: '/learn', label: 'Learn & Quiz', desc: 'Lessons, principles & knowledge quiz' },
  { to: '/about', label: 'About & Methodology', desc: 'Research standards & creator credits' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setArchiveOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setArchiveOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setArchiveOpen(false);
        setMobileOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        navigate('/search');
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [navigate]);

  const solid = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-[#C5A15B]/25 bg-[#10291F]/96 backdrop-blur-md shadow-lg'
          : 'bg-gradient-to-b from-[#0B1D16]/85 via-[#0B1D16]/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link to="/" className="group flex items-center gap-3 focus-visible:outline-[#C5A15B]">
          <img src="/favicon.svg" alt="" className="h-9 w-9 shrink-0 rounded-sm" />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-[0.14em] text-[#FFFFFF] transition-colors group-hover:text-[#D9BE83]">
              QUAID ARCHIVE
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5A15B]">
              150th Anniversary Edition
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {PRIMARY_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-[13px] font-medium tracking-[0.06em] transition-colors ${
                  isActive ? 'text-[#D9BE83]' : 'text-[#F5F1E8]/85 hover:text-[#FFFFFF]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute inset-x-3.5 -bottom-0.5 h-[1.5px] bg-[#C5A15B]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setArchiveOpen((prev) => !prev)}
              aria-expanded={archiveOpen}
              className={`flex items-center gap-1 px-3.5 py-2 text-[13px] font-medium tracking-[0.06em] transition-colors ${
                ARCHIVE_LINKS.some((l) => l.to === location.pathname)
                  ? 'text-[#D9BE83]'
                  : 'text-[#F5F1E8]/85 hover:text-[#FFFFFF]'
              }`}
            >
              <span>Archive</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  archiveOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {archiveOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 mt-2 w-72 overflow-hidden rounded-sm border border-[#C5A15B]/30 bg-[#10291F] shadow-2xl"
                >
                  <div className="p-2">
                    {ARCHIVE_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block rounded-sm px-3.5 py-2.5 transition-colors hover:bg-[#173A2C]"
                      >
                        <div className="text-sm font-medium text-[#F5F1E8]">{item.label}</div>
                        <div className="mt-0.5 text-xs text-[#F5F1E8]/60">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/search"
            aria-label="Global Archive Search (Ctrl+K)"
            title="Search Archive (Ctrl+K)"
            className="ml-2 flex items-center gap-2 rounded-sm border border-[#C5A15B]/45 px-3 py-1.5 text-xs font-medium tracking-wider text-[#F5F1E8] transition-colors hover:border-[#C5A15B] hover:bg-[#C5A15B] hover:text-[#10291F]"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/search"
            aria-label="Search Archive"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#C5A15B]/35 text-[#F5F1E8]"
          >
            <Search className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#C5A15B]/35 text-[#F5F1E8]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#C5A15B]/20 bg-[#0B1D16] lg:hidden"
          >
            <nav className="mx-auto max-w-7xl space-y-1 px-6 py-5" aria-label="Mobile Navigation">
              <Link
                to="/"
                className="block rounded-sm px-3 py-2.5 text-sm font-medium text-[#F5F1E8] hover:bg-[#173A2C]"
              >
                Home
              </Link>
              {PRIMARY_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block rounded-sm px-3 py-2.5 text-sm font-medium text-[#F5F1E8] hover:bg-[#173A2C]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="my-2 h-px bg-[#C5A15B]/20" />
              <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A15B]">
                Archive & Learning
              </div>
              {ARCHIVE_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block rounded-sm px-3 py-2.5 text-sm text-[#F5F1E8]/85 hover:bg-[#173A2C]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
