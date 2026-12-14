
import { Router } from 'express';

import { getNews } from '../services/newsService.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const news = await getNews();

    res.json(news);
  } catch (error) {
    console.error('[NEWS API]', error);

    res.status(503).json({
      error: 'NEWS_UNAVAILABLE',
      message: 'Не удалось загрузить новости. Попробуйте позже.',
    });
  }
});

export default router;
