const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "Username already exists"],
    required: [true, "username is required"],
  },

  email: {
    type: String,
    unique: [true, "Email already exists"],
    required: [true, "email is required"],
  },

  password: {
    type: String,
    required: [true, "password is required"],
  },

  bio: String,
  profileImage: {
    type: String,
    default:
      "https://ik.imagekit.io/sushantimage/user-default.jpg?updatedAt=1793191746201",
  },
  followers: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
  ],
  following: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
  ],
});

const UserModel = mongoose.model("User", userSchema);
module.exports = UserModel;
