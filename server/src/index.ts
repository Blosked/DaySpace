
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

// Корневой маршрут
app.get('/', (_req, res) => {
  res.json({
    name: 'DaySpace API',
    version: '0.1.0',
    status: 'running',
    endpoints: {
      health: '/api/health',
    },
  });
});

// Проверка работоспособности сервера
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'DaySpace API',
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`DaySpace API: http://localhost:${PORT}`);
});
