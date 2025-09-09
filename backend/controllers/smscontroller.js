const client = require('../utils/twilio.js');
const jwt = require('jsonwebtoken');
const Farmer = require('../models/farmer.js');
const Session = require('../models/session.js');
dotenv = require('dotenv');
dotenv.config();

module.exports.sendOtp = async (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ message: 'Phone number is required' });
  }

  try {
    const verification = await client.verify.services(process.env.TWILIO_VERIFY_SID)
      .verifications
      .create({ to: phoneNumber, channel: 'sms' });

    res.status(200).json({ message: 'OTP sent successfully', verification });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send OTP', error: error.message });
  }
}

module.exports.verifyOtp = async (req, res) => {
  const { phoneNumber, otp } = req.body;

  if (!phoneNumber || !otp) {
    return res.status(400).json({ message: 'Phone number and OTP are required' });
  }

  try {
    const verificationCheck = await client.verify.services(process.env.TWILIO_VERIFY_SID)
      .verificationChecks
      .create({ to: phoneNumber, code: otp });

    if (verificationCheck.status === 'approved') {
      const token = jwt.sign({ phoneNumber }, process.env.JWT_SECRET, { expiresIn: '1h' });

        await Session.create({
        farmerId: Farmer._id,
        loginTime: new Date(),
        method: 'phone',
      });

      res.status(200).json({ message: 'OTP verified successfully', token });
    } else {
      res.status(400).json({ message: 'Invalid OTP' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Failed to verify OTP', error: error.message });
  }
}
