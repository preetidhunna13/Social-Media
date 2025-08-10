const express = require('express');
const app = express();
const authRoutes = require('./routes/auth.routes');
const postRoutes = require('./routes/post.routes');
const cookieParser = require('cookie-parser');

app.use(cookieParser());
app.use(express.json());


app.use('/auth', authRoutes);
app.use('/posts', postRoutes);

module.exports = app;// Middleware to parse JSON bodies
app.use(express.json());