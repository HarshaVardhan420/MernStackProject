// ------------------ Farmer Schema Validation ------------------
// schema.js
const { body } = require('express-validator');

const { checkSchema } = require('express-validator');

const farmerValidation = checkSchema({
  fullName: {
    notEmpty: {
      errorMessage: 'Full name is required'
    },
    trim: true,
    escape: true
  },
  phone: {
    notEmpty: {
      errorMessage: 'Phone number is required'
    },
    matches: {
      options: /^[0-9]{10}$/,
      errorMessage: 'Phone number must be 10 digits'
    },
    trim: true,
    escape: true
  },
  aadharNumber: {
    notEmpty: {
      errorMessage: 'Aadhaar number is required'
    },
    matches: {
      options: /^\d{12}$/,
      errorMessage: 'Aadhaar number must be 12 digits'
    },
    trim: true,
    escape: true
  },
  cultivationPractices: {
    notEmpty: {
      errorMessage: 'Cultivation practice is required'
    },
    trim: true,
    escape: true
  },
  landHoldings: {
    notEmpty: {
      errorMessage: 'Land holdings are required'
    },
    isFloat: {
      options: { gt: 0 },
      errorMessage: 'Land holdings must be a positive number'
    }
  },
  landUnit: {
    notEmpty: {
      errorMessage: 'Land unit is required'
    },
    isIn: {
      options: [['acre', 'hectare']],
      errorMessage: 'Land unit must be either "acre" or "hectare"'
    },
    trim: true,
    escape: true
  },

  // Crops array
  'crops.*.name': {
    notEmpty: {
      errorMessage: 'Crop name is required'
    },
    trim: true,
    escape: true
  },
  'crops.*.quantity': {
    notEmpty: {
      errorMessage: 'Crop quantity is required'
    },
    isFloat: {
      options: { gt: 0 },
      errorMessage: 'Quantity must be a positive number'
    }
  },
  'crops.*.unit': {
    notEmpty: {
      errorMessage: 'Crop unit is required'
    },
    trim: true,
    escape: true
  },

  // Livestock array
  'livestock.*.type': {
    notEmpty: {
      errorMessage: 'Livestock type is required'
    },
    trim: true,
    escape: true
  },
  'livestock.*.count': {
    notEmpty: {
      errorMessage: 'Livestock count is required'
    },
    isInt: {
      options: { gt: 0 },
      errorMessage: 'Livestock count must be a positive integer'
    }
  },
  'livestock.*.rearingPractices': {
    optional: true,
    isString: {
      errorMessage: 'Rearing practices must be a string'
    },
    trim: true,
    escape: true
  }
});

module.exports = farmerValidation;



// ------------------ FarmerProfile Schema Validation ------------------


// validators/paymentSchema.js

const paymentValidationRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Donor name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),

  body('amount')
    .notEmpty().withMessage('Amount is required')
    .isNumeric().withMessage('Amount must be a number')
    .custom((value) => {
      if (value < 300) {
        throw new Error('Minimum donation amount is ₹300');
      }
      return true;
    }),
];

module.exports = {
  farmerValidation,
  paymentValidationRules
};