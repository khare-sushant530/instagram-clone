const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "Username already exists"],
    require: [true, "username is required"],
  },

  email: {
    type: String,
    unique: [true, "Email already exists"],
    require: [true, "email is required"],
  },

  password: {
    type: String,
    require: [true, "password is required"],
  },

  bio: String,
  profileImage: {
    type: String,
    default:
      "https://ik.imagekit.io/sushantimage/user-default.jpg?updatedAt=1793191746201",
  },
});

const UserModel = mongoose.model("User", userSchema);
module.exports = UserModel;
