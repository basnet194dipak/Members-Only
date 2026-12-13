import { Router } from "express";
import {
  DisplayPostFourm,
  CreatePostController,
} from "../controller/PostController.js";

let PostRouter = Router();

PostRouter.get("/", DisplayPostFourm);
PostRouter.post("/", CreatePostController);

export default PostRouter;
