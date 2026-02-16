/**
 * Express router for handling comment-related API endpoints.
 * 
 * @module routes/api/comments
 * @requires express
 * @requires mongoose
 */

/**
 * Retrieves all comments for a specific post.
 * 
 * @route GET /api/comments/:postId
 * @param {string} req.params.postId - The ID of the post to fetch comments for
 * @returns {object[]} 200 - Array of comment objects
 * @returns {object} 500 - Error message if fetching comments fails
 * @async
 */

/**
 * Deletes a comment by its ID.
 * 
 * @route DELETE /api/comments/:commentId
 * @param {string} req.params.commentId - The ID of the comment to delete
 * @returns {object} 200 - Success message and deleted comment data
 * @returns {object} 404 - Error message if comment not found
 * @returns {object} 500 - Error message if deletion fails
 * @async
 */

/**
 * Creates a new comment on a specific post.
 * 
 * @route POST /api/comments/:postId
 * @param {string} req.params.postId - The ID of the post to comment on
 * @param {object} req.body - Request body
 * @param {string} req.body.text - The comment text content
 * @param {string} req.body.userId - The ID of the user posting the comment
 * @returns {object} 201 - The newly created comment object
 * @returns {object} 400 - Error message if required fields are missing
 * @returns {object} 500 - Error message if saving comment fails
 * @async
 */
const router = require("express").Router();
const mongoose = require("mongoose");
const Comment = mongoose.model("Comment");

module.exports = router;

// Hey GitHub Copilot, canyou help me with this code? I want to create a route that allows users to post comments on a specific post. The route should be a POST request to /api/comments/:postId, where :postId is the ID of the post the comment is associated with. The request body should contain the comment text and the user ID of the commenter. The route should save the comment to the database and return the saved comment in the response.
// Function to fetch all comments
router.get("/:postId", async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch comments" });
  }
});

// add another endpoint for deleting a comment
router.delete("/:commentId", async (req, res) => {
    try {
        const deletedComment = await Comment.findByIdAndDelete(req.params.commentId);
        
        if (!deletedComment) {
            return res.status(404).json({ error: "Comment not found" });
        }
        
        res.json({ message: "Comment deleted successfully", data: deletedComment });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete comment" });
    }
});
