import express from "express";
import { dbConnection } from "./database/connection.js";
import userRouter from "./module/user/user.router.js";
import postRouter from "./module/post/post.router.js";
import commentRouter from "./module/comment/comment.router.js";

export const bootstrap = async () => {
  const app = express();
  const port = 3001;

  app.use(express.json());

  await dbConnection();
  await app.use("/users", userRouter);
  await app.use("/posts", postRouter);
  await app.use("/comments", commentRouter);

  app.listen(port, () => {
    console.log(`Server is running in port ${port}`);
  });
};
