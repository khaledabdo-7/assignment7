import { Router } from "express";
import {
  bulkOfComments,
  commentDetails,
  findAndCount,
  recentComments,
  updateComment,
  upsertComment,
} from "./comment.controller.js";

const commentRouter = Router();

commentRouter.post("/comments", bulkOfComments);
commentRouter.patch("/update-comment/:id/", updateComment);
commentRouter.post("/find-or-create", upsertComment);
commentRouter.get("/search", findAndCount);
commentRouter.get("/newest", recentComments);
commentRouter.get("/details/:id/", commentDetails);

export default commentRouter;
