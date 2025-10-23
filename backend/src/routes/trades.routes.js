import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listTrades, getTrade, createTrade, updateTrade, deleteTrade } from '../controllers/trades.controller.js';

const router = Router();

router.get('/', requireAuth(['admin','guest','student']), listTrades);
router.get('/:id', requireAuth(['admin','guest','student']), getTrade);
router.post('/', requireAuth(['admin']), createTrade);
router.put('/:id', requireAuth(['admin']), updateTrade);
router.delete('/:id', requireAuth(['admin']), deleteTrade);

export default router;
