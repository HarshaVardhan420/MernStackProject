const express = require('express');
const router = express.Router();
const { loginAdmin } = require('../controllers/admincontroller');
const { verifyAdminToken } = require('../middleware/authmiddleware');

// Login route
router.post('/login', loginAdmin);

// Protected route example
router.get('/dashboard', verifyAdminToken, (req, res) => {
  res.json({ message: 'Welcome Admin Dashboard', admin: req.admin });
});

module.exports = router;
