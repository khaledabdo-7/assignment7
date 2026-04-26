import { userSchema } from "../../models/user.model.js";

export const CreateUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const exist = await userSchema.findOne({ where: { email } });
    if (exist) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }
    const user = await userSchema.create({ name, email, password, role });
    return res.status(201).json({
      success: true,
      message: "User added successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const upsertUSer = async (req, res) => {
  const { name, email, password, role } = req.body;
  const { id } = req.params;
  try {
    const [user, created] = await userSchema.upsert(
      { id: id, name, email, password, role },

      { validate: false },
    );
    return res.status(200).json({
      success: true,
      message: "User created or updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getUser = async (req, res) => {
  const { email } = req.query;
  try {
    const user = await userSchema.findOne({ email: email });
    if (user) {
      return res.status(200).json({
        user: user,
      });
    }

    return res.status(404).json({
      success: false,
      message: "No user found",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getUSerById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = userSchema.findByPk(id, {
      attributes: { exclude: "role" },
    });
    if (!user) {
      return res.status(404).json({
        message: "no user found",
      });
    }

    return res.status(200).json({
      user: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
