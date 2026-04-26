import { Model, Op } from "sequelize";
import { Comment } from "../../models/comment.model.js";
import { Post } from "../../models/post.model.js";
import { userSchema } from "../../models/user.model.js";

export const bulkOfComments = async (req, res) => {
  const { commentData } = req.body;
  try {
    if (
      !commentData ||
      !Array.isArray(commentData) ||
      commentData.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please add an array of comments",
      });
    }
    const comments = await Comment.bulkCreate(commentData);
    return res.status(201).json({
      success: true,
      message: "Comments added successfully",
      data: comments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const updateComment = async (req, res) => {
  const { id } = req.params;
  const { userID, content } = req.body;
  try {
    const existComment = await Comment.findOne({ where: { id } });

    if (!existComment) {
      return res.status(404).json({
        success: false,
        message: " Comment not found",
      });
    }
    if (existComment.userID !== userID) {
      return res.status(400).json({
        success: false,
        message: "You are not authorized to update this comment",
      });
    }
    await Comment.update({ content }, { where: { id } });
    return res.status(200).json({
      success: true,
      message: "Comment updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const upsertComment = async (req, res) => {
  const { id } = req.params;
  const { userID, postID, content } = req.body;
  try {
    const [comment, created] = await Comment.upsert({
      id,
      userID,
      postID,
      content,
    });
    if (created) {
      return res.status(201).json({
        success: true,
        message: "Comment created successfully",
        data: comment,
      });
    }
    if (comment) {
      return res.status(200).json({
        success: true,
        created: false,
        message: "Comment updated successfully",
        data: comment,
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const findAndCount = async (req, res) => {
  try {
    const comments = await Comment.findAndCountAll({
      where: {
        content: {
          [Op.like]: "%the%",
        },
      },
    });
    if (comments.count === 0) {
      return res.status(404).json({
        message: "No comments found",
      });
    }

    return res.status(200).json({
      success: true,
      data: comments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const recentComments = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 3;
  const offset = (page - 1) * limit;
  try {
    const comments = await Comment.findAndCountAll({
      limit: limit,
      offset: offset,
      order: [["createdAt", "DESC"]],
    });
    if (comments.count === 0) {
      return res.status(404).json({
        message: "No comments found",
      });
    }

    return res.status(200).json({
      success: true,
      data: comments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const commentDetails = async (req, res) => {
  const { id } = req.params;
  try {
    const comment = await Comment.findByPk(id, {
      include: [
        {
          model: userSchema,
        },
        {
          model: Post,
        },
      ],
    });
    if (!comment) {
      return res.status(404).json({
        message: "no comment found",
      });
    }

    return res.status(200).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
