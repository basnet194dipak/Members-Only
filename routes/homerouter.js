import { Router } from "express";
import HomeController from "../controller/homeController.js";

let homeRouter = Router();

homeRouter.get(["/", "/home"], HomeController);

export default homeRouter;
