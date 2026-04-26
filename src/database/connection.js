import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("assignment", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

export const dbConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
    databaseSync();
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

const databaseSync = async () => {
  const { userSchema } = await import("../models/user.model.js");
  const { Post } = await import("../models/post.model.js");
  const { Comment } = await import("../models/comment.model.js");
  Post.belongsTo(userSchema, {
    foreignKey: "userID",
  });
  Comment.belongsTo(userSchema, {
    foreignKey: "userID",
  });
  Post.hasMany(Comment, {
    foreignKey: "postID",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  userSchema.hasMany(Comment, {
    foreignKey: "userID",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  userSchema.hasMany(Post, {
    foreignKey: "userID",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  await sequelize.sync({
    alter: true,
    // force: true
  });
};
