import { Router, Request, Response } from 'express';
import requestsRouter from './requests.routes';

const router = Router();

router.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

router.use('/api/requests', requestsRouter);

export default router;

