import { useState, useEffect } from 'react';
import { fetchDB, saveDB } from '../../services/api';
import { DB } from '../../types';

export const HallEditor = () => {
  const [db, setDb] = useState<DB | null>(null);
  const [selectedSessionId, setSelectedSessionId] = useState<string>('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await fetchDB();
    setDb(data);
    if (data.sessions.length > 0) {
      setSelectedSessionId(data.sessions[0].id);
    }
  };

  const handleUpdateLayout = async (rows: number, cols: number) => {
    if (!db || !selectedSessionId) return;

    // Constrain layout dimensions
    const newRows = Math.max(1, Math.min(20, rows));
    const newCols = Math.max(1, Math.min(30, cols));

    const newDb = { ...db };
    const sessionIndex = newDb.sessions.findIndex(s => s.id === selectedSessionId);

    if (sessionIndex !== -1) {
      newDb.sessions[sessionIndex] = {
        ...newDb.sessions[sessionIndex],
        hallLayout: { rows: newRows, cols: newCols }
      };

      setDb(newDb);
      await saveDB(newDb);
    }
  };

  if (!db) return <div>Жүктелуде... / Загрузка...</div>;

  const selectedSession = db.sessions.find(s => s.id === selectedSessionId);
  const currentRows = selectedSession?.hallLayout?.rows || 10;
  const currentCols = selectedSession?.hallLayout?.cols || 12;

  return (
    <div>
      <h3 className="text-xl font-bold mb-6">Зал конфигурациясы / Конфигурация зала</h3>

      <div className="bg-slate-700/50 p-6 rounded-lg border border-slate-600 mb-8">
        <label className="block text-sm text-slate-400 mb-2">Сеансты таңдаңыз / Выберите сеанс</label>
        <select
          value={selectedSessionId}
          onChange={(e) => setSelectedSessionId(e.target.value)}
          className="w-full bg-slate-800 border border-slate-600 rounded p-3 focus:border-primary focus:outline-none mb-6"
        >
          {db.sessions.map(session => (
            <option key={session.id} value={session.id}>{session.name} - {session.time}</option>
          ))}
        </select>

        {selectedSession && (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800 p-4 rounded border border-slate-600 flex items-center justify-between">
              <span className="text-slate-300">Қатарлар (Rows):</span>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleUpdateLayout(currentRows - 1, currentCols)}
                  className="w-8 h-8 rounded bg-slate-600 hover:bg-slate-500 font-bold"
                >-</button>
                <span className="text-xl font-bold w-6 text-center">{currentRows}</span>
                <button
                  onClick={() => handleUpdateLayout(currentRows + 1, currentCols)}
                  className="w-8 h-8 rounded bg-slate-600 hover:bg-slate-500 font-bold"
                >+</button>
              </div>
            </div>

            <div className="bg-slate-800 p-4 rounded border border-slate-600 flex items-center justify-between">
              <span className="text-slate-300">Орындар (Cols):</span>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleUpdateLayout(currentRows, currentCols - 1)}
                  className="w-8 h-8 rounded bg-slate-600 hover:bg-slate-500 font-bold"
                >-</button>
                <span className="text-xl font-bold w-6 text-center">{currentCols}</span>
                <button
                  onClick={() => handleUpdateLayout(currentRows, currentCols + 1)}
                  className="w-8 h-8 rounded bg-slate-600 hover:bg-slate-500 font-bold"
                >+</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {selectedSession && (
        <div>
          <h4 className="font-bold text-slate-400 mb-4 text-center">Зал көрінісі (Алдын ала қарау) / Предпросмотр зала</h4>
          <div className="flex flex-col items-center p-4 bg-slate-900 rounded-lg overflow-x-auto border border-slate-700">
            <div className="w-full max-w-lg bg-slate-800 rounded-t-xl h-8 mb-6 flex items-center justify-center border-b-2 border-primary/50">
              <span className="text-slate-500 text-xs uppercase tracking-widest">Экран</span>
            </div>

            <div className="flex flex-col gap-1">
              {Array.from({ length: currentRows }).map((_, r) => (
                <div key={r} className="flex gap-1 justify-center">
                  {Array.from({ length: currentCols }).map((_, c) => (
                    <div key={`${r}-${c}`} className="w-4 h-4 bg-slate-600 rounded-sm"></div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};