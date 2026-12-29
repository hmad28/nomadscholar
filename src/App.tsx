import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Footer, MobileNav, Navbar, SkipLink } from './components/layout';
import { Toast } from './components/ui';
import type { TranslationKey } from './data/translations';
import { useApp } from './hooks/useApp';
import { AboutPage } from './pages/AboutPage';
import { DossierPage } from './pages/DossierPage';
import { ExplorePage } from './pages/ExplorePage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SquadsPage } from './pages/SquadsPage';
import { TrackDetailPage } from './pages/TrackDetailPage';

export function App() {
  const { t } = useApp();
  const [toastKey, setToastKey] = useState<TranslationKey | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-paper pb-20 text-ink lg:pb-0">
      <SkipLink />
      <Navbar onLanguageChange={() => setToastKey('toast.languageChanged')} />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8"
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/tracks/:id" element={<TrackDetailPage />} />
          <Route path="/dossier" element={<DossierPage />} />
          <Route path="/squads" element={<SquadsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <MobileNav />

      <Toast
        message={toastKey ? t(toastKey) : null}
        tone="info"
        dismissLabel={t('common.close')}
        onDismiss={() => setToastKey(null)}
      />
    </div>
  );
}

export default App;
