const {
  validateUsername,
  validateEmail,
  validatePassword,
} = require("../helper/validation");
const { hashPassword, comparePasswords } = require("../helper/hashing");
const User = require("../models/User");
const jwt = require('jsonwebtoken');

const helloworld = (req, res) => {
  res.json("Hello World!");
};

const login = async (req, res) => {
  const { username, password } = req.body;

  if (!username) {
    return res.status(400).json({ error: "Username is required" });
  }
  if (!password) {
    return res.status(400).json({ error: "Password is required" });
  }

  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const match = await comparePasswords(password, user.password);
    if (!match) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { email: user.email, id: user._id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    req.session.token = token;
    res.json({ success: user });
  } catch (error) {
    console.error('[Auth] Login error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const register = async (req, res) => {
  const { username, email, password } = req.body;

  const v_username = await validateUsername(username);
  if (v_username.status === false) {
    return res.status(400).json({ error: v_username.message });
  }

  const v_email = await validateEmail(email);
  if (v_email.status === false) {
    return res.status(400).json({ error: v_email.message });
  }

  const v_password = await validatePassword(password);
  if (v_password.status === false) {
    return res.status(400).json({ error: v_password.message });
  }

  try {
    const hashedPassword = await hashPassword(password);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { email: user.email, id: user._id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    req.session.token = token;
    res.status(201).json({ success: user });
  } catch (error) {
    console.error('[Auth] Register error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const logout = async (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('[Auth] Logout error:', err.message);
      return res.status(500).json({ error: 'Failed to logout' });
    }
    res.clearCookie('connect.sid');
    res.json({ success: 'Logged out' });
  });
};

const getProfile = (req, res) => {
  const { token } = req.session;
  if (!token) {
    return res.json(null);
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.json(null);
    }
    res.json(user);
  });
};

module.exports = {
  helloworld,
  login,
  register,
  logout,
  getProfile
};
