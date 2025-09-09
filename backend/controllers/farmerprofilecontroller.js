// const FarmerProfile = require('../models/livestock.js');

// // POST: Create profile
// exports.createFarmerProfile = async (req, res) => {
//   try {
//     const newProfile = new FarmerProfile(req.body);
//     await newProfile.save();
//     res.status(201).json({ message: 'Profile created successfully', data: newProfile });
//   } catch (error) {
//     res.status(500).json({ message: 'Error creating profile', error: error.message });
//   }
// };

// // GET: Get profile by farmerId
// exports.getFarmerProfile = async (req, res) => {
//   try {
//     const profile = await FarmerProfile.findOne({ farmerId: req.params.farmerId });
//     if (!profile) {
//       return res.status(404).json({ message: 'Profile not found' });
//     }
//     res.status(200).json(profile);
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching profile', error: error.message });
//   }
// };

// // PUT: Update profile
// exports.updateFarmerProfile = async (req, res) => {
//   try {
//     const updatedProfile = await FarmerProfile.findOneAndUpdate(
//       { farmerId: req.params.farmerId },
//       req.body,
//       { new: true }
//     );
//     if (!updatedProfile) {
//       return res.status(404).json({ message: 'Profile not found' });
//     }
//     res.status(200).json({ message: 'Profile updated', data: updatedProfile });
//   } catch (error) {
//     res.status(500).json({ message: 'Error updating profile', error: error.message });
//   }
// };

// // DELETE: Delete profile
// exports.deleteFarmerProfile = async (req, res) => {
//   try {
//     const deletedProfile = await FarmerProfile.findOneAndDelete({ farmerId: req.params.farmerId });
//     if (!deletedProfile) {
//       return res.status(404).json({ message: 'Profile not found' });
//     }
//     res.status(200).json({ message: 'Profile deleted successfully' });
//   } catch (error) {
//     res.status(500).json({ message: 'Error deleting profile', error: error.message });
//   }
// };
