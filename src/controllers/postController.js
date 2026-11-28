const Post = require("../models/Post");
const User = require("../models/User");
const Comment = require("../models/Comment");
const sequelize = require("../config/database");

const createPost = async (req, res) => {
    try {
     const { title, content, userId } = req.body;

     const post = new Post({
        title,
        content,
        userId
        });

     await post.save();

     return res.status(201).json({
        message: "Post added successfully.",
        post
        });

    } catch (error) {
        return res.status(400).json({
         message: error.message
     });
   }
};

const deletePost = async (req, res) => {
   try {
     const { postId } = req.params;
     const { userId } = req.body;

      const post = await Post.findByPk(postId);

      if (!post) {
          return res.status(404).json({
             message: "Post not found."
        });
    }

      if (post.userId !== userId) {
         return res.status(403).json({
           message: "You are not allowed to delete this post."
        });
        }

       await post.destroy();

        return res.status(200).json({
           message: "Post deleted successfully."
        });

    } catch (error) {
         return res.status(400).json({
           message: error.message
     });
    }
};

const getPostsDetails = async (req, res) => {
   try {
     const posts = await Post.findAll({
        attributes: ["id", "title"],
        include: [
           {
             model: User,
             attributes: ["id", "name"]
         },
         {
            model: Comment,
             attributes: ["id", "content"]
        }
     ]
     });

     return res.status(200).json(posts);

    } catch (error) {
        return res.status(400).json({
          message: error.message
        });
    }
};

const getPostsCommentCount = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: [
         "id",
         "title",
         [
           sequelize.fn("COUNT", sequelize.col("Comments.id")),
           "commentCount"
         ]
     ],
       include: [
         {
           model: Comment,
           attributes: []
         }
     ],
          group: ["Post.id"]
      });

        return res.status(200).json(posts);

    } catch (error) {
        return res.status(400).json({
           message: error.message
        });
    }
};

module.exports = {
    createPost,
    deletePost,
    getPostsDetails,
    getPostsCommentCount
    
};