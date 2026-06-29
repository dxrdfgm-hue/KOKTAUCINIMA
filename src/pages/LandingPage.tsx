import { useEffect, useState } from 'react';
import { fetchDB, saveDB } from '../services/api';
import { DB } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { MovieCard } from '../components/MovieCard';
import { SessionList } from '../components/SessionList';

interface LandingPageProps {
  onSelectSession: (sessionId: string) => void;
}

export default function LandingPage({ onSelectSession }: LandingPageProps) {
  const [db, setDb] = useState<DB | null>(null);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await fetchDB();
      setDb(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (movieId: string) => {
    if (!db) return;
    const updatedMovies = db.movies.map(m => {
      if (m.id === movieId) {
        return { ...m, votes: (m.votes || 0) + 1 };
      }
      return m;
    });

    // Sort top 5 based on votes if needed, though simple update is fine
    const updatedDb = { ...db, movies: updatedMovies };
    setDb(updatedDb);
    await saveDB(updatedDb);
  };

  if (loading || !db) return <div className="text-center p-10">Жүктелуде... / Загрузка...</div>;

  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="bg-primary w-2 h-8 rounded-full inline-block"></span>
          {t('sessions_title')}
        </h2>
        <SessionList sessions={db.sessions} movies={db.movies} onSelectSession={onSelectSession} />
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="bg-secondary w-2 h-8 rounded-full inline-block"></span>
          TOP Фильмдер / Топ фильмы
        </h2>
        {db.movies.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {db.movies
              .sort((a, b) => (b.votes || 0) - (a.votes || 0))
              .slice(0, 5)
              .map(movie => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onVote={() => handleVote(movie.id)}
                />
              ))}
          </div>
        ) : (
          <p className="text-slate-400">Фильмдер тізімі бос / Список фильмов пуст</p>
        )}
      </section>
    </div>
  );
}