const Comment = require("../models/Comment");
const User = require("../models/User");
const Post = require("../models/Post");
const { Op } = require("sequelize");

const createComments = async (req, res) => {
   try {
     const comments = await Comment.bulkCreate(req.body);

      return res.status(201).json({
         message: "Comments added successfully.",
         comments
        });

    } catch (error) {
        return res.status(400).json({
          message: error.message
     });
    }
};

const  updateComment = async (req, res) => {
    try {
        const { commentId } = req.params;
        const { content, userId } = req.body;

        const comment = await Comment.findByPk(commentId);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found."
            });
        }

        if (comment.userId !== Number(userId)) {
            return res.status(403).json({
                message: "You are not allowed to update this comment."
            });
        }

        comment.content = content;

        await comment.save();

        return res.status(200).json({
            message: "Comment updated successfully.",
            comment
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
}; 

const findOrCreateComment = async (req, res) => {
    try {
      const { postId, userId, content } = req.body;

      const [comment, created] = await Comment.findOrCreate({
         where: {
             postId,
             userId,
             content
         },
            defaults: {
             postId,
             userId,
             content
         }
     });

        return res.status(created ? 201 : 200).json({
          message: created
             ? "Comment created successfully."
             : "Comment already exists.",
            comment
        });

    } catch (error) {
        return res.status(400).json({
         message: error.message
        });
    }
};

const searchComments = async (req, res) => {
    try {
      const { word } = req.query;

      const result = await Comment.findAndCountAll({
         where: {
            content: {
                 [Op.iLike]: `%${word}%`
             }
         }
     });

      return res.status(200).json(result);

    } catch (error) {
        return res.status(400).json({
          message: error.message
        });
    }
};


const getNewestComments = async (req, res) => {
    try {
      const { postId } = req.params;

      const comments = await Comment.findAll({
         where: {
         postId
     },
         order: [["createdAt", "DESC"]],
         limit: 3
    });

      return res.status(200).json(comments);

    } catch (error) {
        return res.status(400).json({
         message: error.message
        });
    }
};


const getCommentDetails = async (req, res) => {
    try {
      const { id } = req.params;

      const comment = await Comment.findByPk(id, {
         include: [
          {
            model: User,
            attributes: ["id", "name"]
          },
          {
             model: Post,
             attributes: ["id", "title", "content"]
          }
        ]
      });

        if (!comment) {
            return res.status(404).json({
             message: "Comment not found."
            });
        }

      return res.status(200).json(comment);

    } catch (error) {
        return res.status(400).json({
         message: error.message
        });
    }
};

module.exports = {
    createComments,
    updateComment,
    findOrCreateComment,
    searchComments,
    getNewestComments,
    getCommentDetails
};