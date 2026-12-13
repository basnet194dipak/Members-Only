import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import homeRouter from "./routes/homerouter.js";
import CreateAccountRouter from "./routes/CreateAccountRouter.js";
import LoginRouter from "./routes/LoginRouter.js";
import session from "express-session";
import passport from "passport";
import PostRouter from "./routes/PostRouter.js";
import "./config/passport.js";

let app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

if (!process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET must be set in the environment");
}

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  }),
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/signup", CreateAccountRouter);
app.use("/login/", LoginRouter);
app.use("/create/", PostRouter);
app.post("/logout", (req, res, next) => {
  req.logout((error) => {
    if (error) {
      return next(error);
    }

    res.redirect("/");
  });
});
app.use("/", homeRouter);

app.get("/{*splat}", (req, res) => {
  res.render("404", { messages: "Server Error" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, (error) => {
  if (error) {
    console.log("Error");
  } else {
    console.log(`Listening on port ${PORT}`);
  }
});
