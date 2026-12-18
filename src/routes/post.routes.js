const express = require("express");
const postRoutes = express.Router();
const postController = require("../controllers/post.controller");
// post /api/posts [protected] - means only those who are logged in can create post , also those who have valid token to create post
const multer = require("multer");
//-->multer is a middleware for handling multipart/form-data, which is primarily used for uploading files. It makes it easy to handle file uploads in Node.js applications.
// -->also to read the file come from frontend we need to use multer middleware in backend (types ofstorage - memoryStorage{store temporarly} and diskStorage)
const upload = multer({ storage: multer.memoryStorage() });

// uses middleware
const identifyUser = require("../middlewares/auth.middleware");

//->post /api/posts
//->Use middlweare(identifyUser in Between api and Controller (like given below down))
postRoutes.post(
  "/",
  upload.single("image"),
  identifyUser,
  postController.createPostController,
);

//->Get /api/posts
postRoutes.get("/", identifyUser, postController.getAllPostsController);

//-> GET /api/posts/details/:postId
// returns the details of a specific post based on the provided postId also check whether the post belong to user that is request come from
postRoutes.get(
  "/details/:postId",
  identifyUser,
  postController.getPostDetailsController,
);

module.exports = postRoutes;
