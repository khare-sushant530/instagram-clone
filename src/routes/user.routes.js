const express = require("express");
const userRoutes = express.Router();
const userController = require("../controllers/user.controller");
const identifyUser = require("../middlewares/auth.middleware");

/*
 * @route Post api/users/follow/:username
 * @ description follow a user
 * @ access private
 */
userRoutes.post(
  "/follow/:username",
  identifyUser,
  userController.followUserController,
);

/*
 * @route Post api/users/unfollow/:username
 * @ description follow a user
 * @ access private
 */
userRoutes.post(
  "/unfollow/:username",
  identifyUser,
  userController.unfollowUserController,
);

module.exports = userRoutes;
