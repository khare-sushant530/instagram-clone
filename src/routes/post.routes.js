const express = require("express");
const postRoutes = express.Router();
const postController = require("../controllers/post.controller");
// post /api/posts [protected] - means only those who are logged in can create post , also those who have valid token to create post
const multer = require("multer");
//-->multer is a middleware for handling multipart/form-data, which is primarily used for uploading files. It makes it easy to handle file uploads in Node.js applications.
// -->also to read the file come from frontend we need to use multer middleware in backend (types ofstorage - memoryStorage{store temporarly} and diskStorage)
const upload = multer({ storage: multer.memoryStorage() });

postRoutes.post("/", upload.single("image"), postController.createPostController);

module.exports = postRoutes;
