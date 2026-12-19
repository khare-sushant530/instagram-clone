const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
// Middleware to parse JSON requests - only read json data , can't read file bydefault
app.use(express.json());
app.use(cookieParser());

//->required routes
const authRoutes = require("./routes/auth.routes");
const postRoutes = require("./routes/post.routes");
const userRoutes = require("./routes/user.routes");

/*using routes */
// ->post method for register - api/auth/register

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);


module.exports = app;
