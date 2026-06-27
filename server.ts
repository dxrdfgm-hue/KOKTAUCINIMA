import express from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';

const app = express();
const PORT = 3001;
const DB_FILE = path.join(process.cwd(), 'db.json');

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Бастапқы деректер
const initialData = {
  movies: [],
  tickets: [],
  sessions: [
    { id: 'session1', name: '1-СЕАНС', time: '15:00 көрсетілімі', movieId: '' },
    { id: 'session2', name: '2-СЕАНС', time: '19:30 көрсетілімі', movieId: '' },
  ],
  bookings_map: {
    session1: [],
    session2: [],
  }
};

// Деректерді оқу
const readDB = () => {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
    return initialData;
  }
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
};

// Деректерді жазу
const writeDB = (data: any) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// API Endpoints
app.get('/api/db', (req, res) => res.json(readDB()));

app.post('/api/save', (req, res) => {
  writeDB(req.body);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
