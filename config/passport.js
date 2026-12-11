import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";
import { getSpecificUser, getUserById } from "../database/user_db.js";

passport.use(
    new LocalStrategy(async (username, password, done) => {
        try {
            const user = await getSpecificUser(username);

            if (!user) {
                return done(null, false, {
                    message: "Incorrect username"
                });
            }

            const passwordMatches = await bcrypt.compare(password, user.password);
            if (!passwordMatches) {
                return done(null, false, {
                    message: "Incorrect password"
                });
            }

            return done(null, user);

        } catch (err) {
            return done(err);
        }
    })
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await getUserById(id);
        done(null, user || false);
    } catch (err) {
        done(err);
    }
});

export default passport;