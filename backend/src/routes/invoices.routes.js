import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listInvoices, getInvoice, createInvoice, updateInvoice, deleteInvoice } from '../controllers/invoices.controller.js';

const router = Router();

router.get('/', requireAuth(['admin','guest','student']), listInvoices);
router.get('/:id', requireAuth(['admin','guest','student']), getInvoice);
router.post('/', requireAuth(['admin']), createInvoice);
router.put('/:id', requireAuth(['admin']), updateInvoice);
router.delete('/:id', requireAuth(['admin']), deleteInvoice);

export default router;
