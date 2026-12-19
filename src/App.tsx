import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MuseumLayout } from './layouts/MuseumLayout';
import { HomePage } from './pages/HomePage';

const BiographyPage = lazy(() => import('./pages/BiographyPage').then((m) => ({ default: m.BiographyPage })));
const TimelinePage = lazy(() => import('./pages/TimelinePage').then((m) => ({ default: m.TimelinePage })));
const SpeechesPage = lazy(() => import('./pages/SpeechesPage').then((m) => ({ default: m.SpeechesPage })));
const QuotesPage = lazy(() => import('./pages/QuotesPage').then((m) => ({ default: m.QuotesPage })));
const VisionPage = lazy(() => import('./pages/VisionPage').then((m) => ({ default: m.VisionPage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage })));
const DocumentsPage = lazy(() => import('./pages/DocumentsPage').then((m) => ({ default: m.DocumentsPage })));
const SourcesPage = lazy(() => import('./pages/SourcesPage').then((m) => ({ default: m.SourcesPage })));
const SearchPage = lazy(() => import('./pages/SearchPage').then((m) => ({ default: m.SearchPage })));
const LearnPage = lazy(() => import('./pages/LearnPage').then((m) => ({ default: m.LearnPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));

function ArchiveLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#F5F1E8]" role="status">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C5A15B]/30 border-t-[#10291F]" />
        <span className="font-serif text-xs uppercase tracking-[0.22em] text-[#9B7D42]">
          Loading Exhibit
        </span>
      </div>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Suspense fallback={<ArchiveLoader />}>
          <Routes>
            <Route element={<MuseumLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/biography" element={<BiographyPage />} />
              <Route path="/timeline" element={<TimelinePage />} />
              <Route path="/speeches" element={<SpeechesPage />} />
              <Route path="/quotes" element={<QuotesPage />} />
              <Route path="/vision" element={<VisionPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/documents" element={<DocumentsPage />} />
              <Route path="/sources" element={<SourcesPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/learn" element={<LearnPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
