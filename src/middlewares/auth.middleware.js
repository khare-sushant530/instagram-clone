const jwt = require("jsonwebtoken");

//->fetch the token from the request and tell user which user had requested
//->identify krna request kis user ny ki hy
async function identifyUser(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "unAuthorize access ",
    });
  }

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
  //->set new property
  req.user = decoded 

  //->forward the property-->next used to forward the request form middleware to controller
  next()
}


module.exports = identifyUser