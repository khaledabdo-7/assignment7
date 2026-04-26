import { Router } from "express";
import {
  addPost,
  commentCount,
  deletePost,
  postsDetails,
} from "./post.controller.js";

const postRouter = Router();

postRouter.post("/add-post", addPost);
postRouter.delete("/delete-post/:id/", deletePost);
postRouter.get("/posts-details", postsDetails);
postRouter.get("/comment-count", commentCount);

export default postRouter;
