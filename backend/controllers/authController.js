const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// @desc    Login admin
// @route   POST /api/auth/login
// @access  Public
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (admin && (await admin.matchPassword(password))) {
      res.json({
        _id: admin._id,
        email: admin.email,
        token: generateToken(admin._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get current admin profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  res.json({
    _id: req.admin._id,
    email: req.admin.email,
  });
};

// @desc    Create default admin if not exists (run on server start)
const createDefaultAdmin = async () => {
  try {
    const adminExists = await Admin.findOne({ email: 's2025065030@umt.edu.pk' });
    if (!adminExists) {
      const admin = await Admin.create({
        email: 's2025065030@umt.edu.pk',
        password: 'Ahmad$Tabassum',
      });
      console.log('Default admin created:', admin.email);
    } else {
      console.log('Default admin already exists');
    }
  } catch (error) {
    console.error('Error creating default admin:', error.message);
  }
};

module.exports = { loginAdmin, getMe, createDefaultAdmin };