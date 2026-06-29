import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { SessionManager } from '../components/admin/SessionManager';
import { HallEditor } from '../components/admin/HallEditor';
import { Analytics } from '../components/admin/Analytics';

interface AdminPanelProps {
  onBack: () => void;
}

type AdminTab = 'sessions' | 'layout' | 'analytics';

export default function AdminPanel({ onBack }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('sessions');
  const { t } = useLanguage();

  const handleLogin = (e: import('react').FormEvent) => {
    e.preventDefault();
    if (pin === '2026') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError(t('wrong_pin'));
      setPin('');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-20 p-8 bg-slate-800 rounded-xl shadow-2xl border border-slate-700">
        <h2 className="text-2xl font-bold mb-6 text-center">{t('admin_panel')}</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder={t('enter_pin')}
              className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-center text-xl tracking-[0.5em] focus:border-primary focus:outline-none"
              autoFocus
            />
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button type="submit" className="w-full bg-primary hover:bg-emerald-400 text-slate-900 font-bold py-3 rounded transition-colors">
            Кіру / Войти
          </button>
        </form>
        <button onClick={onBack} className="w-full mt-4 text-slate-400 hover:text-white text-sm">
          ← {t('back')}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-6 h-[calc(100vh-100px)]">
      <div className="w-full md:w-64 bg-slate-800 rounded-lg p-4 border border-slate-700 shrink-0">
        <h2 className="text-xl font-bold mb-6 pb-2 border-b border-slate-700">{t('admin_panel')}</h2>

        <nav className="space-y-2">
          <button
            onClick={() => setActiveTab('sessions')}
            className={`w-full text-left px-4 py-3 rounded transition-colors ${activeTab === 'sessions' ? 'bg-primary text-slate-900 font-medium' : 'hover:bg-slate-700 text-slate-300'}`}
          >
            {t('sessions')}
          </button>
          <button
            onClick={() => setActiveTab('layout')}
            className={`w-full text-left px-4 py-3 rounded transition-colors ${activeTab === 'layout' ? 'bg-primary text-slate-900 font-medium' : 'hover:bg-slate-700 text-slate-300'}`}
          >
            {t('layout')}
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`w-full text-left px-4 py-3 rounded transition-colors ${activeTab === 'analytics' ? 'bg-primary text-slate-900 font-medium' : 'hover:bg-slate-700 text-slate-300'}`}
          >
            {t('analytics')}
          </button>
        </nav>

        <div className="mt-auto pt-8">
          <button onClick={onBack} className="w-full text-slate-400 hover:text-white flex items-center gap-2 px-4 py-2 hover:bg-slate-700 rounded transition-colors">
            ← {t('back')}
          </button>
        </div>
      </div>

      <div className="flex-1 bg-slate-800 rounded-lg p-6 border border-slate-700 overflow-y-auto">
        {activeTab === 'sessions' && <SessionManager />}
        {activeTab === 'layout' && <HallEditor />}
        {activeTab === 'analytics' && <Analytics />}
      </div>
    </div>
  );
}