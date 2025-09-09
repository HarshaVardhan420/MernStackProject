const Manager = require('../models/manager');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

const registerManager = async (req, res) => {
  const { name, email, phoneNumber, password } = req.body;

  const existing = await Manager.findOne({ email });
  if (existing) return res.status(400).json({ message: 'Manager already exists' });

  const manager =  new Manager({ name, email, phoneNumber, password });
  await manager.save();


  res.status(201).json({
    message: 'Manager registered successfully',
    manager: {
      id: manager._id,
      name: manager.name,
      email: manager.email,
      phoneNumber: manager.phoneNumber,
      token: generateToken(manager._id)
    }
  });
};

const loginManager = async (req, res) => {
  const { email, password } = req.body;

  const manager = await Manager.findOne({ email });
  if (manager && (await manager.matchPassword(password))) {
    res.status(200).json({
      message: 'Login successful',
      manager: {
        id: manager._id,
        name: manager.name,
        email: manager.email,
        token: generateToken(manager._id)
      }
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

module.exports = { registerManager, loginManager };
