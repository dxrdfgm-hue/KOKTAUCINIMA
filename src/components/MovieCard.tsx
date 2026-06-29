import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onVote?: () => void;
  key?: string | number;
}

export const MovieCard = ({ movie, onVote }: MovieCardProps) => {
  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow flex flex-col h-full">
      <div className="relative aspect-[2/3] w-full bg-slate-700">
        {movie.posterUrl ? (
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-slate-500">
            No Poster
          </div>
        )}
        {movie.votes !== undefined && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-slate-900 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-md">
            ⭐ {movie.votes}
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-lg mb-2 line-clamp-2">{movie.title}</h3>
        {movie.description && (
          <p className="text-slate-400 text-sm mb-4 line-clamp-3 flex-grow">{movie.description}</p>
        )}

        {onVote && (
          <button
            onClick={onVote}
            className="mt-auto w-full bg-slate-700 hover:bg-slate-600 text-white py-2 rounded font-medium transition-colors border border-slate-600"
          >
            Дауыс беру / Голосовать
          </button>
        )}
      </div>
    </div>
  );
};