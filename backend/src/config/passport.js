import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { Strategy as LocalStrategy } from 'passport-local';
import bcrypt from 'bcryptjs';
import User from '../models/User.model.js';

export function configurePassport(passport) {
	const secret = process.env.JWT_SECRET || 'devsecret';
	const opts = {
		jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
		secretOrKey: secret,
		ignoreExpiration: false,
	};

	passport.use(
		new JwtStrategy(opts, async (jwtPayload, done) => {
			try {
				// jwtPayload contains { id, role, name, username, studentId, iat, exp }
				return done(null, jwtPayload);
			} catch (err) {
				return done(err, false);
			}
		})
	);

	// Local strategy for username/password with sessions
	passport.use(new LocalStrategy(async (username, password, done) => {
		try {
			const user = await User.findOne({ username });
			if (!user) return done(null, false, { message: 'Invalid credentials' });
			const ok = await bcrypt.compare(password, user.passwordHash);
			if (!ok) return done(null, false, { message: 'Invalid credentials' });
			const sessionUser = { id: user._id.toString(), role: user.role, name: user.name, username: user.username, studentId: user.student };
			return done(null, sessionUser);
		} catch (err) { return done(err); }
	}));

	// Serialize minimal safe object into session
	passport.serializeUser((user, done) => {
		done(null, user);
	});
	passport.deserializeUser((obj, done) => {
		done(null, obj);
	});
}

