import { useState } from 'react';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import LandingPage from './pages/LandingPage';
import SeatSelection from './pages/SeatSelection';
import AdminPanel from './pages/AdminPanel';

export type Page = 'landing' | 'seat-selection' | 'admin';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const { language, toggleLanguage } = useLanguage();

  const navigateTo = (page: Page, sessionId?: string) => {
    setCurrentPage(page);
    if (sessionId) {
      setSelectedSessionId(sessionId);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="p-4 bg-slate-800 flex justify-between items-center">
        <h1 className="text-xl font-bold cursor-pointer" onClick={() => navigateTo('landing')}>
          GRAND CINEMA 2026
        </h1>
        <div className="flex gap-4">
          <button
            onClick={toggleLanguage}
            className="text-sm bg-slate-700 px-3 py-1 rounded font-semibold uppercase"
          >
            {language}
          </button>
          <button
            onClick={() => navigateTo('admin')}
            className="text-sm bg-slate-700 px-3 py-1 rounded"
          >
            Admin
          </button>
        </div>
      </header>

        <main className="container mx-auto p-4">
          {currentPage === 'landing' && (
            <LandingPage onSelectSession={(id) => navigateTo('seat-selection', id)} />
          )}
          {currentPage === 'seat-selection' && selectedSessionId && (
            <SeatSelection sessionId={selectedSessionId} onBack={() => navigateTo('landing')} />
          )}
        {currentPage === 'admin' && (
          <AdminPanel onBack={() => navigateTo('landing')} />
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;