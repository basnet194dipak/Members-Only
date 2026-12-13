import { Router } from "express";
import {
  DisplaySignUp,
  CreateAccountController,
} from "../controller/createAccountController.js";

let CreateAccountRouter = Router();

CreateAccountRouter.get("/", DisplaySignUp);
CreateAccountRouter.post("/", CreateAccountController);
export default CreateAccountRouter;
