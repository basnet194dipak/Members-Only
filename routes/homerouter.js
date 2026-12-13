import { Router } from "express";
import HomeController from "../controller/homeController.js";
import {
  DisplayJoin,
  JoinController,
  LeaveClub,
} from "../controller/JoinController.js";
import { DeletePostController } from "../controller/PostController.js";

let homeRouter = Router();

homeRouter.post(
  "/delete-post/:post_id/",
  (req, res, next) => {
    const { post_id } = req.params;
    console.log("I was supposed to reach here", post_id);
    next();
  },
  DeletePostController,
);

homeRouter.get("/leave_club/", LeaveClub);

homeRouter.get("/join/", DisplayJoin);
homeRouter.post("/join/", JoinController);

homeRouter.get(["/", "/home"], HomeController);

export default homeRouter;
