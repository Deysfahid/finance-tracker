const DB = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'financeiq_secret_2024', { expiresIn: '30d' });

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password, monthlyBudget } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success: false, message: 'Name, email and password are required' });

    if (DB.findOne('users', { email: email.toLowerCase() })) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = DB.insert('users', { name, email: email.toLowerCase(), password: hashed, monthlyBudget: parseFloat(monthlyBudget) || 0 });

    const token = generateToken(user._id);
    res.status(201).json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, monthlyBudget: user.monthlyBudget } });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password required' });

    const user = DB.findOne('users', { email: email.toLowerCase() });
    if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    const token = generateToken(user._id);
    res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, monthlyBudget: user.monthlyBudget } });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

// GET /api/auth/me
const getMe = (req, res) => {
  const { _id: id, name, email, monthlyBudget } = req.user;
  res.json({ success: true, user: { id, name, email, monthlyBudget } });
};

// PUT /api/auth/budget
const updateBudget = (req, res) => {
  try {
    const { monthlyBudget } = req.body;
    const updated = DB.updateById('users', req.user._id, { monthlyBudget: parseFloat(monthlyBudget) });
    res.json({ success: true, user: { id: updated._id, name: updated.name, email: updated.email, monthlyBudget: updated.monthlyBudget } });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

module.exports = { register, login, getMe, updateBudget };
