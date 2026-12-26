import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import rootRouter from './routes';

export function createApp() {
  const app = express();

  const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:3000';
  app.use(cors({ origin: corsOrigin }));
  app.use(express.json());

  app.use(rootRouter);

  app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: 'Route not found' });
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
      error: 'An unexpected server error occurred. Please try again later.',
    });
  });

  return app;
}
