import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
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

            // Compare password here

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
        done(null, user);
    } catch (err) {
        done(err);
    }
});

export default passport;