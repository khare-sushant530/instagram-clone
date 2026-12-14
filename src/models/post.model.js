const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  caption: {
    type: String,
    default: "",
  },
  imgUrl: {
    type: String,
    required: [true, "image is required for creating post"],
  },
  //-> userId is required for creating post
  user: {
    ref: "User",
    type: mongoose.Schema.Types.ObjectId,
    required: [true, "userId is required for creating post"],
  },
});

const PostModel = mongoose.model("Post", postSchema);

module.exports = PostModel;
