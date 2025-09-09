// const mongoose = require('mongoose');

// const cropSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   quantity: { type: Number, required: true },
//   unit: { type: String, required: true },
// }, { _id: false });

// const livestockSchema = new mongoose.Schema({
//   type: { type: String, required: true },
//   count: { type: Number, required: true },
//   rearingPractices: { type: String },
// }, { _id: false });

// const farmerSchema = new mongoose.Schema({
//   fullName: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   phone: {
//     type: String,
//     required: true,
//     match: /^[0-9]{10}$/
//   },
//   aadharNumber: {
//     type: String,
//     required: true,
//     match: /^\d{12}$/,
//     unique: true
//   },
//   cultivationPractices: {
//     type: String,

//   },
//   landHoldings: {
//     type: Number,
//     required: true,
//     min: 0
//   },
//   landUnit: {
//     type: String,
//     enum: ['acre', 'hectare'],
//     required: true
//   },
//   crops: [cropSchema],
//   livestock: [livestockSchema]
// }, {
//   timestamps: true
// });

// module.exports = mongoose.model('Farmer', farmerSchema);
