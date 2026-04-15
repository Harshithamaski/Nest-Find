const jwt = require("jsonwebtoken");
const User = require("../models/User");

const optionalAuth = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
    if (!token) return next();

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "nestfind-dev-secret");
    const user = await User.findById(decoded.id).select("name email");
    if (user) {
      req.user = { id: user._id.toString(), name: user.name, email: user.email };
    }
  } catch (_error) {
    // Optional auth should never block open access flow.
  }
  next();
};

module.exports = { optionalAuth };

