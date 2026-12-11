// ->> in router file we only create apis , routes and all logics are written in controller file
const express = require("express");
const authRoutes = express.Router();
const authController = require("../controllers/auth.controller");


authRoutes.post("/register", authController.registerController);

authRoutes.post("/login", authController.loginController);

module.exports = authRoutes;
