const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');

const app = express();

// Middleware to parse JSON requests
app.use(express.json());
app.use(cookieParser());

// ->post method for register - api/auth/register
app.use('/api/auth', authRoutes);

module.exports = app;