const Farmer = require('../models/farmer');


const addFarmer = async (req, res) => {
  try {
    const {body} = req.body;

    // if (!name || !aadharNumber || !phoneNumber || acres || address == null) {
    //   return res.status(400).json({ message: 'All fields are required' });
    // }

    // const existingFarmer = await Farmer.findOne({ aadharNumber });
    // if (existingFarmer) {
    //   return res.status(409).json({ message: 'Farmer already exists with this Aadhaar number' });
    // } else {
      const farmer = new Farmer({ body });
      await farmer.save();
      return res.status(201).json({ message: 'Farmer added successfully', farmer });
    

    // const farmer = await Farmer.create({ body});
    res.status(201).json({ message: 'Farmer added successfully', farmer });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

const getFarmers = async (req, res) => {
  try {
    const farmers = await Farmer.find({});
    res.status(200).json(farmers);
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

const getFarmerById = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.aadharNumber);
    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }
    res.status(200).json(farmer);
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

const updateFarmer = async (req, res) => {
  try {
  const {body} = req.body;

    // if (!name || !aadharNumber || !phoneNumber || acres || address == null) {
    //   return res.status(400).json({ message: 'All fields are required' });
    // }

    const farmer = await Farmer.findByIdAndUpdate(req.params.aadharNumber, { body}, { new: true });
    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }
    res.status(200).json({ message: 'Farmer updated successfully', farmer });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

const deleteFarmer = async (req, res) => {
  try {
    const farmer = await Farmer.findByIdAndDelete(req.params.aadharNumber);
    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }
    res.status(200).json({ message: 'Farmer deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error', error: err.message });
  }
};

module.exports = { addFarmer, getFarmers, getFarmerById, updateFarmer, deleteFarmer };