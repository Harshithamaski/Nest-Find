const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const createToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || "nestfind-dev-secret", { expiresIn: "7d" });

const normalizeEmail = (email = "") => email.trim().toLowerCase();

const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const normalizedEmail = normalizeEmail(email);
  let user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    const hash = await bcrypt.hash(password, 10);
    const fallbackName = normalizedEmail.split("@")[0] || "NestFind User";
    user = await User.create({
      name: fallbackName,
      email: normalizedEmail,
      password: hash,
      provider: "local"
    });
  } else {
    if (!user.password) {
      return res.status(400).json({ message: "This account uses Google sign-in." });
    }
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "Invalid credentials." });
  }

  res.json({
    token: createToken(user._id.toString()),
    user: { id: user._id, name: user.name, email: user.email }
  });
};

const googleDemoLogin = async (req, res) => {
  const { name, email } = req.body;
  const normalizedEmail = normalizeEmail(email || "google.user@nestfind.demo");
  const displayName = (name || "Google User").trim();

  let user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    user = await User.create({
      name: displayName,
      email: normalizedEmail,
      password: "",
      provider: "google-demo"
    });
  }

  res.json({
    token: createToken(user._id.toString()),
    user: { id: user._id, name: user.name, email: user.email }
  });
};

const me = async (req, res) => {
  if (!req.user) return res.status(401).json({ message: "Not signed in." });
  res.json(req.user);
};

module.exports = { login, googleDemoLogin, me };

