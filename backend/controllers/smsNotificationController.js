const client = require('../utils/twilio');

module.exports.sendCustomSMS = async (req, res) => {

  const { phoneNumber, message } = req.body;
  try {
    const result = await client.messages.create({
      body: message || 'Alert: This is a custom message from your application.',
      from: process.env.TWILIO_NUMBER,
      to: phoneNumber
    });

    res.status(200).json({ message: 'SMS sent', sid: result.sid });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send SMS', error: error.message });
  }
};

