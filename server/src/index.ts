
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import newsRoutes from './routes/newsRoutes.js';

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    name: 'DaySpace API',
    version: '0.1.0',
    status: 'running',
    endpoints: {
      health: '/api/health',
      news: '/api/news',
    },
  });
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'DaySpace API',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/news', newsRoutes);

app.listen(PORT, () => {
  console.log(
    `DaySpace API running on http://localhost:${PORT}`
  );
});
