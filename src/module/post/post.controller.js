import { Post } from "../../models/post.model.js";
import { userSchema } from "../../models/user.model.js";
import { Comment } from "../../models/comment.model.js";
import { sequelize } from "../../database/connection.js";
export const addPost = async (req, res) => {
  const { title, content, userID } = req.body;

  try {
    const newPost = new Post({
      title,
      content,
      userID,
    });

    await newPost.save();

    return res.status(201).json({
      success: true,
      message: "Post added successfully",
      data: newPost,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const deletePost = async (req, res) => {
  const { id } = req.params;
  const { userID } = req.body;

  try {
    const postExist = await Post.findOne({ where: { id } });
    if (!postExist) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }
    if (postExist.userID !== userID) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this post.",
      });
    }
    const deletedPost = await Post.destroy({ where: { id } });
    return res.status(200).json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const postsDetails = async (req, res) => {
  try {
    const post = await Post.findAll({
      attributes: ["id", "title"],

      include: [
        {
          model: userSchema,
          attributes: ["id", "name"],
        },
        {
          model: Comment,
          attributes: ["id", "content"],
        },
      ],
    });

    return res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const commentCount = async (req, res) => {
  try {
    const post = await Post.findAll({
      attributes: [
        "id",
        "title",
        [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentCount"],
      ],

      include: [
        {
          model: Comment,
          attributes: [],
        },
      ],
      group: ["Post.id"],
    });

    return res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
