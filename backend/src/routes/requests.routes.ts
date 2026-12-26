import { Router } from 'express';
import { getRequests, postRequest } from '../controllers/requests.controller';

const router = Router();

router.get('/', getRequests);
router.post('/', postRequest);

export default router;
