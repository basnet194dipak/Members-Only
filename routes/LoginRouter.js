import { Router } from "express";

import { DisplayLoginController, LoginController } from "../controller/login_Controller.js";

const LoginRouter = Router()

LoginRouter.get("/", DisplayLoginController)
LoginRouter.post("/", LoginController)

export default LoginRouter;