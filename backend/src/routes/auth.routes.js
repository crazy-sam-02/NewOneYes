import { Router } from 'express';
import passport from 'passport';
import { login, me, ensureAdmin, sessionMe, logout } from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/login', login);
router.get('/me', requireAuth(), me);
router.post('/seed-admin', ensureAdmin); // dev only

// Session-based auth endpoints
router.post('/session-login', passport.authenticate('local'), (req, res) => {
	// req.user is provided by serializeUser
	res.json({ user: req.user });
});
router.get('/session-me', requireAuth(), sessionMe);
router.post('/logout', logout);

export default router;
