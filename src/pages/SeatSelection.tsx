import { useEffect, useState } from 'react';
import { fetchDB, saveDB } from '../services/api';
import { DB, Session } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { SeatGrid } from '../components/SeatGrid';
import { PaymentVerification } from '../components/PaymentVerification';

interface SeatSelectionProps {
  sessionId: string;
  onBack: () => void;
}

export default function SeatSelection({ sessionId, onBack }: SeatSelectionProps) {
  const [db, setDb] = useState<DB | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [showPayment, setShowPayment] = useState(false);
  const { t } = useLanguage();

  const PRICE_PER_SEAT = 1500; // Base price

  useEffect(() => {
    loadData();
  }, [sessionId]);

  const loadData = async () => {
    const data = await fetchDB();
    setDb(data);
    const currSession = data.sessions.find(s => s.id === sessionId);
    if (currSession) {
      setSession(currSession);
    }
  };

  const handleSeatClick = (seatId: string) => {
    setSelectedSeats(prev =>
      prev.includes(seatId)
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId]
    );
  };

  const handleProceedToPayment = () => {
    if (selectedSeats.length > 0) {
      setShowPayment(true);
    }
  };

  const handlePaymentSuccess = async () => {
    if (!db || !session) return;

    // Create ticket and update booked seats
    const newTicket = {
      id: `ticket_${Date.now()}`,
      sessionId: session.id,
      seatIds: selectedSeats,
      totalPrice: selectedSeats.length * PRICE_PER_SEAT,
      status: 'paid' as const,
      code: Math.floor(1000 + Math.random() * 9000).toString(), // 4-digit code
      timestamp: Date.now()
    };

    const updatedDb = { ...db };
    updatedDb.tickets.push(newTicket);

    if (!updatedDb.bookings_map[session.id]) {
      updatedDb.bookings_map[session.id] = [];
    }
    updatedDb.bookings_map[session.id].push(...selectedSeats);

    await saveDB(updatedDb);

    alert(`Төлем сәтті өтті! Билет коды / Код билета: ${newTicket.code}`);
    onBack();
  };

  if (!db || !session) return <div className="text-center p-10">Жүктелуде... / Загрузка...</div>;

  const rows = session.hallLayout?.rows || 10;
  const cols = session.hallLayout?.cols || 12;
  const bookedSeats = db.bookings_map[session.id] || [];
  const totalPrice = selectedSeats.length * PRICE_PER_SEAT;

  if (showPayment) {
    return (
      <div className="max-w-2xl mx-auto">
        <button onClick={() => setShowPayment(false)} className="mb-4 text-slate-400 hover:text-white flex items-center gap-2">
          ← {t('back')}
        </button>
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
          <h2 className="text-2xl font-bold mb-4">Төлем растау / Подтверждение оплаты</h2>
          <p className="mb-6 text-slate-300">
            Жалпы сома / К оплате: <span className="text-primary font-bold text-xl">{totalPrice} ₸</span>
          </p>
          <div className="mb-6">
            <PaymentVerification
              expectedAmount={totalPrice}
              onSuccess={handlePaymentSuccess}
              onReject={(reason) => alert(`Төлем қабылданбады: ${reason}`)}
            />
          </div>
          <button onClick={handlePaymentSuccess} className="w-full bg-slate-700 hover:bg-slate-600 py-3 rounded mt-4 text-sm text-slate-400">
            [DEV] Bypass Payment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex-1">
        <button onClick={onBack} className="mb-6 text-slate-400 hover:text-white flex items-center gap-2">
          ← {t('back')}
        </button>

        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
          <div className="mb-8">
            <h2 className="text-2xl font-bold">{session.name}</h2>
            <p className="text-primary mt-1">{session.time}</p>
          </div>

          <SeatGrid
            rows={rows}
            cols={cols}
            bookedSeats={bookedSeats}
            selectedSeats={selectedSeats}
            onSeatClick={handleSeatClick}
          />
        </div>
      </div>

      <div className="w-full md:w-80 shrink-0">
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 sticky top-4">
          <h3 className="font-bold text-lg mb-4 border-b border-slate-700 pb-2">Таңдалған орындар / Выбранные места</h3>

          {selectedSeats.length === 0 ? (
            <p className="text-slate-400 text-sm mb-6">{t('select_seat')}</p>
          ) : (
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedSeats.map(seat => {
                const [r, c] = seat.split('-');
                return (
                  <span key={seat} className="bg-primary/20 text-primary px-2 py-1 rounded text-sm">
                    {parseInt(r)+1} қ. {parseInt(c)+1} о.
                  </span>
                );
              })}
            </div>
          )}

          <div className="border-t border-slate-700 pt-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-400">{t('total_price')}:</span>
              <span className="text-2xl font-bold text-primary">{totalPrice} ₸</span>
            </div>
          </div>

          <button
            onClick={handleProceedToPayment}
            disabled={selectedSeats.length === 0}
            className="w-full bg-primary hover:bg-emerald-400 disabled:bg-slate-700 disabled:text-slate-500 text-slate-900 font-bold py-3 rounded transition-colors"
          >
            {t('pay')}
          </button>
        </div>
      </div>
    </div>
  );
}