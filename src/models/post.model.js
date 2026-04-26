import { Model, DataTypes, INTEGER } from "sequelize";
import { sequelize } from "../database/connection.js";

export class Post extends Model {}

Post.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    paranoid: true,
    modelName: "Post",
    tableName: "Posts",
    timestamps: true,
  },
);
