import { Router } from "express";
import {
  CreateUser,
  getUser,
  getUSerById,
  upsertUSer,
} from "./user.controller.js";

const userRouter = Router();

userRouter.post("/create-user", CreateUser);
userRouter.put("/upsert-user", upsertUSer);
userRouter.get("/by-email", getUser);
userRouter.get("/by-id/:id", getUSerById);

export default userRouter;
