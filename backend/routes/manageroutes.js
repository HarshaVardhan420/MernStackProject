const express = require('express');
const router = express.Router();

const { registerManager, loginManager } = require('../controllers/managerontroller');
const { addFarmer } = require('../controllers/farmercontroller');
// const { verifyAdminToken } = require('../middleware/authmiddleware');



router.post('/register', registerManager);
router.post('/login', loginManager);
router.post('/add-farmer', addFarmer);

module.exports = router;
