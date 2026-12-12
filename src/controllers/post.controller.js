const postModels = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");

const imagekit = ImageKit({
  privatekey: process.env.IMAGEKIT_PRIVATE_KEY,
});
async function createPostController(req, res) {
  console.log("req.body", req.body, req.file);

  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      message: "Token is not provided ,unauthorized access",
    });
  }

  let decoded = null;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({
      message: "Token is not valid ,unauthorized access",
    });
  }
  console.log("decoded", decoded);

  //   --> sending file from server to imagekit
  const file = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
    folder: "cohort-2-insta-clone-posts-img",
  });


  const post = await postModels.create({
    caption: req.body.caption,
    userId: decoded.id,
    imgUrl: file.url,
  });
  // The HTTP 201 Created status code is used to confirm that a request succeeded and a new resource was created on the server
  res.status(201).json({
    message: "Post created successfully",
    post,
  });
}

module.exports = {
  createPostController,
};
