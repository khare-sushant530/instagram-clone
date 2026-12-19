const postModels = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");
const likeModel = require("../models/like.model");

const imagekit = ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function createPostController(req, res) {
  //->

  //   --> sending file from server to imagekit
  const file = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
    folder: "cohort-2-insta-clone-posts-img",
  });

  const post = await postModels.create({
    caption: req.body.caption,
    imgUrl: file.url,
    //->using muiddle new property req.user.id
    user: req.user.id,
  });
  // The HTTP 201 Created status code is used to confirm that a request succeeded and a new resource was created on the server
  res.status(201).json({
    message: "Post created successfully",
    post,
  });
}

async function getAllPostsController(req, res) {
  const userId = req.user.id;

  const posts = await postModels.find({
    user: userId,
  });

  res.status(200).json({
    message: "Posts fetched successfully",
    posts,
  });
}

//GET api.posts/details/:postid
//-return an detail bout specific post withthe id. also check whether the post belong to the user that is requesting
async function getPostDetailsController(req, res) {
  //->Check the user

  const userId = req.user.id;
  const postId = req.params.postId;

  const post = await postModels.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "post not fuound ",
    });
  }

  const isValidUser = post.user.toString() === userId;

  if (!isValidUser) {
    return res.status(403).json({
      message: "Forbidden Content",
    });
  }

  return res.status(200).json({
    message: "Post fetched suddessfully",
    post,
  });
}

async function likePostController(req, res) {
  const username = req.user.username;
  const postId = req.params.postId;

  const post = await postModels.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "post not found",
    });
  }
  const like = await likeModel.create({
    post: postId,
    user: username,
  });

  res.status(200).json({
    message: "Post like Successfully",
    like,
  });
}
module.exports = {
  createPostController,
  getAllPostsController,
  getPostDetailsController,
  likePostController,
};
