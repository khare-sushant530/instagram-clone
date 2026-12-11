const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const postRoutes = require('./routes/post.routes');

const app = express();

// Middleware to parse JSON requests - only read json data , can't read file bydefault 
app.use(express.json());
app.use(cookieParser());

// ->post method for register - api/auth/register
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
module.exports = app;