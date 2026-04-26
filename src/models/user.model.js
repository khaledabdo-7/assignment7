import { sequelize } from "../database/connection.js";
import { DataTypes } from "sequelize";

export const userSchema = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: {
          args: [2, 30],
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      isEmail: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: {
          args: [6, 30],
        },
      },
    },
    role: {
      type: DataTypes.ENUM("User", "Admin"),
    },
  },
  { timestamps: true },
);
