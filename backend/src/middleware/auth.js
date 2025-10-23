import passport from 'passport';

// Auth middleware that accepts either session-based or JWT-based auth
export function requireAuth(roles = []) {
  return (req, res, next) => {
    // If session exists and user is authenticated
    if (req.isAuthenticated && req.isAuthenticated()) {
      const user = req.user;
      if (roles.length && (!user || !roles.includes(user.role))) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      return next();
    }

    // Fallback to JWT Bearer
    passport.authenticate('jwt', { session: false }, (err, user) => {
      if (err || !user) return res.status(401).json({ message: 'Unauthorized' });
      req.user = user;
      if (roles.length && !roles.includes(user.role)) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      next();
    })(req, res, next);
  };
}
