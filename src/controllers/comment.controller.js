const { Op } = require('sequelize');
const { Comment, User, Post } = require('../models');

async function createComments(req, res) {
  try {
    await Comment.bulkCreate(req.body.comments);
    return res.status(201).json({ message: 'comments created.' });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function updateComment(req, res) {
  try {
    const comment = await Comment.findByPk(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: 'comment not found.' });
    }
    if (String(comment.userId) !== String(req.body.userId)) {
      return res.status(403).json({ message: 'You are not authorized to update this comment.' });
    }
    comment.content = req.body.content;
    await comment.save();
    return res.json({ message: 'Comment updated.' });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function findOrCreateComment(req, res) {
  try {
    const { postId, userId, content } = req.body;
    const [comment, created] = await Comment.findOrCreate({
      where: { postId, userId, content },
      defaults: { postId, userId, content }
    });
    return res.json({ comment, created });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function searchComments(req, res) {
  try {
    const { count, rows: comments } = await Comment.findAndCountAll({
      where: { content: { [Op.like]: `%${req.query.word}%` } }
    });
    if (count === 0) {
      return res.status(404).json({ message: 'no comments found.' });
    }
    return res.json({ count, comments });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to search comments.' });
  }
}

async function getNewestComments(req, res) {
  try {
    const comments = await Comment.findAll({
      where: { postId: req.params.postId },
      order: [['createdAt', 'DESC']],
      limit: 3
    });
    return res.json(comments);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve comments.' });
  }
}

async function getCommentDetails(req, res) {
  try {
    const comment = await Comment.findByPk(req.params.id, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: Post, as: 'post', attributes: ['id', 'title', 'content'] }
      ]
    });
    if (!comment) {
      return res.status(404).json({ message: 'no comment found' });
    }
    return res.json(comment);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve comment.' });
  }
}

module.exports = {
  createComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getCommentDetails
};
