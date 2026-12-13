import { Router } from "express";
import passport from "passport";

import { DisplayLoginController } from "../controller/login_Controller.js";

const LoginRouter = Router();

LoginRouter.get("/", DisplayLoginController);

LoginRouter.post(
  "/",
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
    failureMessage: true,
  }),
);

export default LoginRouter;
