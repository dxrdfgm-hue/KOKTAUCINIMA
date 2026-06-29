export interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  trailerUrl?: string;
  description?: string;
  votes?: number;
}

export interface Session {
  id: string;
  name: string;
  time: string;
  movieId: string;
  hallLayout?: {
    rows: number;
    cols: number;
  };
}

export interface Ticket {
  id: string;
  sessionId: string;
  seatIds: string[];
  totalPrice: number;
  status: 'pending' | 'paid' | 'rejected';
  code: string;
  timestamp: number;
}

export interface DB {
  movies: Movie[];
  tickets: Ticket[];
  sessions: Session[];
  bookings_map: Record<string, string[]>;
  settings?: {
    cinemaName: string;
    logoUrl?: string;
    defaultPrice: number;
  };
}