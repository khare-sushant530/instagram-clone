const postModels = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const imagekit = ImageKit({
  privatekey: process.env.IMAGEKIT_PRIVATE_KEY,
});
async function createPostController(req, res) {
  console.log("req.body", req.body, req.file);

//   --> sending file from server to imagekit 
  const file = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
  });
  res.send(file, "File uploaded successfully");
}

module.exports = {
  createPostController,
};
