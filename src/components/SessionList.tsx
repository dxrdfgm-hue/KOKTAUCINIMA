import { Session, Movie } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface SessionListProps {
  sessions: Session[];
  movies: Movie[];
  onSelectSession: (sessionId: string) => void;
}

export const SessionList = ({ sessions, movies, onSelectSession }: SessionListProps) => {
  const { t } = useLanguage();

  if (sessions.length === 0) {
    return <div className="text-slate-400 text-center py-8">Сеанстар жоқ / Нет сеансов</div>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {sessions.map((session) => {
        const movie = movies.find(m => m.id === session.movieId);

        return (
          <div
            key={session.id}
            className="bg-slate-800 p-5 rounded-lg border border-slate-700 hover:border-primary/50 transition-colors cursor-pointer group flex flex-col"
            onClick={() => onSelectSession(session.id)}
          >
            <div className="flex justify-between items-start mb-3">
              <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                {session.time}
              </span>
              <span className="text-slate-400 text-sm">{session.name}</span>
            </div>

            <h4 className="font-bold text-lg mb-4 group-hover:text-primary transition-colors line-clamp-2 flex-grow">
              {movie ? movie.title : 'Фильм таңдалмаған / Фильм не выбран'}
            </h4>

            <button className="w-full bg-slate-700 group-hover:bg-primary group-hover:text-white transition-colors py-2 rounded font-medium mt-auto">
              {t('buy_ticket')}
            </button>
          </div>
        );
      })}
    </div>
  );
};