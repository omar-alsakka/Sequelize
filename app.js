const express = require('express');
const userRoutes = require('./src/routes/user.routes');
const postRoutes = require('./src/routes/post.routes');
const commentRoutes = require('./src/routes/comment.routes');
const { getById } = require('./src/controllers/user.controller');

const app = express();

app.use(express.json());
app.use('/users', userRoutes);
app.get('/user/:id', getById);
app.use('/posts', postRoutes);
app.use('/comments', commentRoutes);

module.exports = app;
