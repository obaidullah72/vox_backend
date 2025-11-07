const jwt = require("jsonwebtoken");
const statusCodes = require("http-status-codes");
const { HTTPError } = require("../utils/response");

const authenticateToken = (req, res, next) => {
  console.log("🔐 [AUTH CHECK]:", req.originalUrl);

  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    const error = new HTTPError("JWT Token missing", statusCodes.UNAUTHORIZED);
    return res.status(statusCodes.UNAUTHORIZED).json(error);
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      const error = new HTTPError(
        "Invalid or expired token",
        statusCodes.FORBIDDEN
      );
      return res.status(statusCodes.FORBIDDEN).json(error);
    }

    req.user = user;
    next();
  });
};

module.exports = { authenticateToken };
