const express = require('express');
const router = express.Router();
const { createOrder, verifyPayment, getAllDonations } = require('../controllers/paymentcontroller');
const { paymentValidationRules }  = require('../middleware/schema');
const { validationResult } = require('express-validator');

const runValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

router.post('/create-order', paymentValidationRules, runValidation, createOrder);
router.post('/verify-payment', verifyPayment);
router.get('/get-donations', getAllDonations);

module.exports = router;