const express = require("express");
const router = express.Router();

const {
  createComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getCommentDetails
} = require("../controllers/commentController");

router.post("/comments", createComments);
router.patch("/comments/:commentId", updateComment);
router.post("/comments/find-or-create", findOrCreateComment);
router.get("/comments/search", searchComments);
router.get("/comments/newest/:postId", getNewestComments);
router.get("/comments/details/:id", getCommentDetails);

module.exports = router;