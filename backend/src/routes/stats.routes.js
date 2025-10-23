import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { adminStats, studentStats, guestStats, revenueByTrade, studentEnrollmentTrend, enrollmentTrendWithTrade, revenueVsTarget, tradeDistribution, feeCollectionByTrade } from '../controllers/stats.controller.js';

const router = Router();

router.get('/admin', requireAuth(['admin']), adminStats);
router.get('/student/:id', requireAuth(['student','admin']), studentStats);
router.get('/guest', requireAuth(['guest','admin']), guestStats);
// Charts / aggregates (admin and guest can view)
router.get('/revenue-by-trade', requireAuth(['admin','guest']), revenueByTrade);
router.get('/student-enrollment-trend', requireAuth(['admin','guest']), studentEnrollmentTrend);
// Reports
router.get('/reports/enrollment-trend', requireAuth(['admin','guest']), enrollmentTrendWithTrade);
router.get('/reports/revenue-vs-target', requireAuth(['admin','guest']), revenueVsTarget);
router.get('/reports/trade-distribution', requireAuth(['admin','guest']), tradeDistribution);
router.get('/reports/fee-collection-by-trade', requireAuth(['admin','guest']), feeCollectionByTrade);

export default router;
