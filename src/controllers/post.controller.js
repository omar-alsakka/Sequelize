const { Post, User, Comment } = require('../models');

async function createPost(req, res) {
  try {
    const post = new Post(req.body);
    await post.save();
    return res.status(201).json({ message: 'Post created successfully.' });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function deletePost(req, res) {
  try {
    const userId = req.body.userId || req.query.userId || req.get('x-user-id');
    const post = await Post.findByPk(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }
    if (!userId || String(post.userId) !== String(userId)) {
      return res.status(403).json({ message: 'You are not authorized to delete this post.' });
    }
    await post.destroy();
    return res.json({ message: 'Post deleted.' });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to delete post.' });
  }
}

async function getPostDetails(req, res) {
  try {
    const posts = await Post.findAll({
      attributes: ['id', 'title'],
      include: [
        { model: User, as: 'user', attributes: ['id', 'name'] },
        { model: Comment, as: 'comments', attributes: ['id', 'content'] }
      ]
    });
    return res.json(posts);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve posts.' });
  }
}

async function getCommentCounts(req, res) {
  try {
    const posts = await Post.findAll({
      attributes: ['id', 'title'],
      include: [{ model: Comment, as: 'comments', attributes: ['id'] }]
    });
    return res.json(posts.map((post) => ({
      id: post.id,
      title: post.title,
      commentCount: post.comments.length
    })));
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve comment counts.' });
  }
}

module.exports = { createPost, deletePost, getPostDetails, getCommentCounts };
