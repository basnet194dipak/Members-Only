import { Router } from "express";
import HomeController from "../controller/homeController.js";
import {DisplayJoin, JoinController,LeaveClub} from "../controller/JoinController.js"

let homeRouter = Router();




homeRouter.get("/leave_club/", LeaveClub)

homeRouter.get("/join/", DisplayJoin)
homeRouter.post("/join/", JoinController)

homeRouter.get(["/", "/home"], HomeController);


export default homeRouter;
