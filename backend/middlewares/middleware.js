const jwt = require("jsonwebtoken");

exports.auth = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token is missing, please send token for authentication",
      });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decoded, "decoded")


    // attach user data to request
   
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};