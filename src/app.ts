import express from 'express';
import cors from 'cors';
import { logger } from './middleware/logger';
import healthRouter from './routes/health';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(logger);

  app.use('/health', healthRouter);

  app.get('/', (_req, res) => {
    res.json({ name: 'koma-back', status: 'ok', version: '0.1.0' });
  });

  return app;
}
