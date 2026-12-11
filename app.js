import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import homeRouter from "./routes/homerouter.js";
import CreateAccountRouter from "./routes/CreateAccountRouter.js";
import LoginRouter from "./routes/LoginRouter.js"
import session  from "express-session";
import passport from "passport";
import Strategy from "passport-local"
import "./config/passport.js";


let app = express();

// app.js
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// static content
// app.js
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.use(express.urlencoded({ extended: true }));
app.use(express.json())

app.use(session({ secret: "cats", resave: false, saveUninitialized: false }));
app.use(passport.session());


app.use("/signup", CreateAccountRouter)
app.use("/login/", LoginRouter)
app.use("/", homeRouter);

app.get("/{*splat}", (req, res) => {
  res.render("404");
});

// Session middleware
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
}));

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());


const PORT = process.env.PORT || 3000;

app.listen(PORT, (error) => {
  if (error) {
    console.log("Error");
  } else {
    console.log(`Listening on port ${PORT}`);
  }
});
