import { useState, useEffect } from 'react';
import { fetchDB, saveDB } from '../../services/api';
import { DB, Session } from '../../types';

export const SessionManager = () => {
  const [db, setDb] = useState<DB | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [currentSession, setCurrentSession] = useState<Partial<Session>>({});

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await fetchDB();
    setDb(data);
  };

  const handleSave = async () => {
    if (!db || !currentSession.name || !currentSession.time) return;

    const newDb = { ...db };

    if (currentSession.id) {
      // Edit
      newDb.sessions = newDb.sessions.map(s =>
        s.id === currentSession.id ? currentSession as Session : s
      );
    } else {
      // Add
      const newSession: Session = {
        id: `session_${Date.now()}`,
        name: currentSession.name,
        time: currentSession.time,
        movieId: currentSession.movieId || '',
        hallLayout: { rows: 10, cols: 12 }
      };
      newDb.sessions.push(newSession);
      newDb.bookings_map[newSession.id] = [];
    }

    setDb(newDb);
    await saveDB(newDb);
    setIsEditing(false);
    setCurrentSession({});
  };

  const handleDelete = async (id: string) => {
    if (!db) return;
    if (!confirm('Сеансты өшіруге сенімдісіз бе? / Уверены что хотите удалить сеанс?')) return;

    const newDb = { ...db };
    newDb.sessions = newDb.sessions.filter(s => s.id !== id);
    delete newDb.bookings_map[id];

    setDb(newDb);
    await saveDB(newDb);
  };

  if (!db) return <div>Жүктелуде... / Загрузка...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold">Сеанстарды басқару / Управление сеансами</h3>
        <button
          onClick={() => { setIsEditing(true); setCurrentSession({}); }}
          className="bg-primary hover:bg-emerald-400 text-slate-900 font-bold px-4 py-2 rounded"
        >
          + Жаңа сеанс / Новый сеанс
        </button>
      </div>

      {isEditing && (
        <div className="bg-slate-700 p-4 rounded-lg mb-6 border border-slate-600">
          <h4 className="font-bold mb-4">{currentSession.id ? 'Өңдеу / Редактирование' : 'Қосу / Добавление'}</h4>
          <div className="grid gap-4 mb-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Сеанс атауы / Название сеанса</label>
              <input
                type="text"
                value={currentSession.name || ''}
                onChange={e => setCurrentSession({...currentSession, name: e.target.value})}
                className="w-full bg-slate-800 border border-slate-600 rounded p-2 focus:border-primary focus:outline-none"
                placeholder="Мысалы: 1-СЕАНС"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Уақыты / Время</label>
              <input
                type="text"
                value={currentSession.time || ''}
                onChange={e => setCurrentSession({...currentSession, time: e.target.value})}
                className="w-full bg-slate-800 border border-slate-600 rounded p-2 focus:border-primary focus:outline-none"
                placeholder="Мысалы: 15:00 көрсетілімі"
              />
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 text-slate-300 hover:text-white"
            >
              Болдырмау / Отмена
            </button>
            <button
              onClick={handleSave}
              className="bg-primary text-slate-900 font-bold px-4 py-2 rounded"
            >
              Сақтау / Сохранить
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {db.sessions.map(session => (
          <div key={session.id} className="bg-slate-700/50 p-4 rounded flex justify-between items-center border border-slate-600">
            <div>
              <div className="font-bold">{session.name}</div>
              <div className="text-sm text-primary">{session.time}</div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => { setCurrentSession(session); setIsEditing(true); }}
                className="bg-slate-600 hover:bg-slate-500 px-3 py-1 rounded text-sm transition-colors"
              >
                Өңдеу / Ред.
              </button>
              <button
                onClick={() => handleDelete(session.id)}
                className="bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white px-3 py-1 rounded text-sm transition-colors"
              >
                Өшіру / Удал.
              </button>
            </div>
          </div>
        ))}
        {db.sessions.length === 0 && (
          <p className="text-slate-400 text-center py-4">Сеанстар жоқ / Сеансов нет</p>
        )}
      </div>
    </div>
  );
};