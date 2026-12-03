const express = require('express');
const controller = require('../controllers/post.controller');

const router = express.Router();

router.get('/details', controller.getPostDetails);
router.get('/comment-count', controller.getCommentCounts);
router.post('/', controller.createPost);
router.delete('/:postId', controller.deletePost);

module.exports = router;
