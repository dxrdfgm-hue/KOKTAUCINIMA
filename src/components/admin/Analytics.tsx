import { useState, useEffect } from 'react';
import { fetchDB } from '../../services/api';
import { DB } from '../../types';

export const Analytics = () => {
  const [db, setDb] = useState<DB | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await fetchDB();
    setDb(data);
  };

  if (!db) return <div>Жүктелуде... / Загрузка...</div>;

  const totalTickets = db.tickets.length;
  const totalRevenue = db.tickets.reduce((sum, ticket) => sum + ticket.totalPrice, 0);

  // Today's stats
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const todaysTickets = db.tickets.filter(t => t.timestamp >= startOfDay.getTime());
  const todaysRevenue = todaysTickets.reduce((sum, ticket) => sum + ticket.totalPrice, 0);

  return (
    <div>
      <h3 className="text-xl font-bold mb-6">Аналитика</h3>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-900/40 p-6 rounded-xl border border-emerald-500/30">
          <h4 className="text-emerald-400 font-medium mb-2">Бүгінгі табыс / Доход за сегодня</h4>
          <div className="text-4xl font-bold text-white">{new Intl.NumberFormat('ru-RU').format(todaysRevenue)} ₸</div>
          <div className="text-emerald-400/70 text-sm mt-2">{todaysTickets.length} билет сатылды / билетов продано</div>
        </div>

        <div className="bg-gradient-to-br from-blue-500/20 to-blue-900/40 p-6 rounded-xl border border-blue-500/30">
          <h4 className="text-blue-400 font-medium mb-2">Жалпы табыс / Общий доход</h4>
          <div className="text-4xl font-bold text-white">{new Intl.NumberFormat('ru-RU').format(totalRevenue)} ₸</div>
          <div className="text-blue-400/70 text-sm mt-2">{totalTickets} билет сатылды / билетов продано</div>
        </div>
      </div>

      <div className="bg-slate-700/30 rounded-xl border border-slate-600 p-6">
        <h4 className="font-bold mb-4">Соңғы сатылымдар / Последние продажи</h4>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800 text-slate-400">
              <tr>
                <th className="p-3 rounded-tl-lg">ID</th>
                <th className="p-3">Сеанс</th>
                <th className="p-3">Орындар / Места</th>
                <th className="p-3">Сома / Сумма</th>
                <th className="p-3 rounded-tr-lg">Уақыты / Время</th>
              </tr>
            </thead>
            <tbody>
              {db.tickets.sort((a, b) => b.timestamp - a.timestamp).slice(0, 10).map((ticket) => {
                const session = db.sessions.find(s => s.id === ticket.sessionId);
                return (
                  <tr key={ticket.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                    <td className="p-3 font-mono text-xs text-slate-400">{ticket.code}</td>
                    <td className="p-3">{session?.name || 'Белгісіз / Неизвестно'}</td>
                    <td className="p-3">
                      <div className="flex gap-1 flex-wrap">
                        {ticket.seatIds.map(s => (
                          <span key={s} className="bg-slate-600 px-2 py-0.5 rounded text-xs">{s}</span>
                        ))}
                      </div>
                    </td>
                    <td className="p-3 font-bold text-emerald-400">{ticket.totalPrice} ₸</td>
                    <td className="p-3 text-slate-400">{new Date(ticket.timestamp).toLocaleString('ru-RU')}</td>
                  </tr>
                );
              })}
              {db.tickets.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-slate-500">Деректер жоқ / Нет данных</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};