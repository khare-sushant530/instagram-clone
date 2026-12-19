// -->all the controllers related to authentication will be here
const userModel = require("../models/user.model");
// const crypto = require("crypto"); this consider to very low level package good for practrice and basic use

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

// -->register Controller
async function registerController(req, res) {
  const { username, email, password, bio, profileImage } = req.body;

  const isuserAlreadyExists = await userModel.findOne({
    $or: [{ email }, { username }],
  });

  if (isuserAlreadyExists) {
    return res.status(409).json({
      message:
        "User already exists" +
        (isuserAlreadyExists.email
          ? "Email already exists"
          : "Username already exists"),
    });
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    bio,
    profileImage,
    password: hash,
  });

  // 1 .must be user data and 2.data must be unique
  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1m",
    },
  );

  res.cookie("token", token);

  //   ->never send password in response
  res.status(201).json({
    message: "User registered successfully",
    user: {
      email: user.email,
      username: user.username,
      bio: user.bio,
      profileImage: user.profileImage,
      id: user._id,
    },
  });
}

// -->Login Controller
async function loginController(req, res) {
  const { username, email, password } = req.body;

  // username + password
  // email + password

  const user = await userModel.findOne({
    $or: [
      {
        email: email,
      },
      {
        username: username,
      },
    ],
  });

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "Invalid password",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );
  res
    .status(200)
    .cookie("token", token)
    .json({
      message: "User logged in successfully",
      user: {
        username: user.username,
        email: user.email,
        bio: user.bio,
        profileImage: user.profileImage,
        id: user._id,
      },
    });
}

module.exports = {
  registerController,
  loginController,
};
