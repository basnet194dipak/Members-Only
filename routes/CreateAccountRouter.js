import { Router } from "express";
import { CreateAccountController } from "../controller/createAccountController.js";


const CreateAccountRouter = Router()

CreateAccountRouter.get("/", CreateAccountController);

export default CreateAccountRouter