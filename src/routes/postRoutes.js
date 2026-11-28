const express = require("express");
const router = express.Router();
const { createPost,
        deletePost,
        getPostsDetails,
        getPostsCommentCount } = require("../controllers/postController");

router.post("/posts", createPost);
router.delete("/posts/:postId", deletePost);
router.get("/posts/details", getPostsDetails);
router.get("/posts/comment-count", getPostsCommentCount);

module.exports = router;