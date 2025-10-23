import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listFeeStructures, getFeeStructure, createFeeStructure, updateFeeStructure, deleteFeeStructure } from '../controllers/fees.controller.js';

const router = Router();

router.get('/structures', requireAuth(['admin','guest','student']), listFeeStructures);
router.get('/structures/:id', requireAuth(['admin','guest','student']), getFeeStructure);
router.post('/structures', requireAuth(['admin']), createFeeStructure);
router.put('/structures/:id', requireAuth(['admin']), updateFeeStructure);
router.delete('/structures/:id', requireAuth(['admin']), deleteFeeStructure);

export default router;
