const express = require('express');
const router = express.Router();
const { addFarmer } = require('../controllers/farmercontroller');
const { sendOtp, verifyOtp } = require('../controllers/smscontroller');
const { sendCustomSMS } = require('../controllers/smsNotificationController');
const { farmerValidation } = require('../middleware/schema');
const { validationResult } = require('express-validator');

const runValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });a
  }
  next();
};

router.post('/add', farmerValidation, runValidation, addFarmer);

router.get('/get/:aadharNumber', (req, res) => {
  const farmerAadhar = req.params.aadharNumber;
  // Logic to get farmer by aadharNumber
  res.status(200).json({ message:` Get farmer with ID: ${farmerAadhar}` });
});

router.put('/update/:aadharNumber', (req, res) => {
  const farmerAadhar = req.params.aadharNumber;
  // Logic to update farmer by aadharNumber
  res.status(200).json({ message: `Update farmer with ID: ${farmerAadhar}` });
});

router.delete('/delete/:aadharNumber', (req, res) => {
  const farmerAadhar = req.params.aadharNumber;
  // Logic to delete farmer by aadharNumber
  res.status(200).json({ message: `Delete farmer with ID: ${farmerAadhar} `});
});

router.get('/get', (req, res) => {
  res.status(200).json({ message: 'Get all farmers' });
});

router.post('/send-otp', sendOtp);

router.post('/verify-otp', verifyOtp);

router.post('/sms-notification', sendCustomSMS);

module.exports = router;