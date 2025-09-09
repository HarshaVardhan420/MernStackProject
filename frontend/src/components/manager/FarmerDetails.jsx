import React, { useState, useEffect } from 'react';
// Step 1: Import useNavigate
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FaSearch, FaEdit, FaTrash, FaTimes, FaFilter, FaUserPlus } from 'react-icons/fa';

const initialFarmers = [
  { id: 1, fullName: "Sunil Sharma", phone: "9876543210", aadharNumber: "123456789012", landArea: "5 acres", cropSowing: "Wheat" },
  { id: 2, fullName: "Anjali Verma", phone: "9876543211", aadharNumber: "234567890123", landArea: "10 acres", cropSowing: "Rice" },
  { id: 3, fullName: "Rajesh Kumar", phone: "9876543212", aadharNumber: "345678901234", landArea: "3 acres", cropSowing: "Cotton" },
  { id: 4, fullName: "Priya Singh", phone: "9876543213", aadharNumber: "456789012345", landArea: "8 acres", cropSowing: "Sugarcane" },
  { id: 5, fullName: "Amit Patel", phone: "9876543214", aadharNumber: "567890123456", landArea: "12 acres", cropSowing: "Wheat" },
  { id: 6, fullName: "Kavita Reddy", phone: "9876543215", aadharNumber: "678901234567", landArea: "7 acres", cropSowing: "Pulses" },
];

const FarmerDetails = () => {
    // Step 2: Initialize the navigate function
    const navigate = useNavigate();


    const [farmers, setFarmers] = useState(initialFarmers);
    const [filteredFarmers, setFilteredFarmers] = useState(initialFarmers);
    const [searchTerm, setSearchTerm] = useState('');
    const [cropFilter, setCropFilter] = useState('All');
    
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [farmerToDelete, setFarmerToDelete] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);
    
    const { register, handleSubmit, setValue, reset, formState: { errors } } = useForm();

    useEffect(() => {
        let result = farmers;

        if (searchTerm) {
            result = result.filter(farmer =>
                farmer.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                farmer.phone.includes(searchTerm) ||
                farmer.aadharNumber.includes(searchTerm)
            );
        }

        if (cropFilter !== 'All') {
            result = result.filter(farmer => farmer.cropSowing === cropFilter);
        }


        setFilteredFarmers(result);
    }, [searchTerm, cropFilter, farmers]);

    const handleDeleteClick = (farmer) => {
        setFarmerToDelete(farmer);
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        setFarmers(farmers.filter(f => f.id !== farmerToDelete.id));
        setShowDeleteModal(false);
        setFarmerToDelete(null);

    };

    const handleEditClick = (farmer) => {
        setValue('id', farmer.id);
        setValue('fullName', farmer.fullName);
        setValue('phone', farmer.phone);
        setValue('landArea', farmer.landArea);
        setShowEditModal(true);
    };

    const onUpdateFarmer = (data) => {
        setFarmers(farmers.map(f => f.id === data.id ? { ...f, ...data } : f));
        setShowEditModal(false);
        reset();

    };

    const closeModal = () => {
        setShowEditModal(false);
        setShowDeleteModal(false);
        reset();
    };

    const uniqueCrops = ['All', ...new Set(farmers.map(f => f.cropSowing))];


    return (
        <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                    <h1 className="text-3xl font-bold text-gray-800">Your Farmers</h1>
                    <Link to="/add-farmer" className="flex items-center py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium w-full sm:w-auto justify-center">
                        <FaUserPlus className="mr-2" />
                        Add New Farmer
                    </Link>

                </div>

                <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-4 p-4 bg-white rounded-lg shadow">
                    <div className="relative w-full sm:flex-1">
                        <FaSearch className="absolute top-3 left-3 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by Name, Phone, or Aadhaar..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="relative w-full sm:w-auto">
                         <FaFilter className="absolute top-3 left-3 text-gray-400" />
                        <select
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-green-500"
                            value={cropFilter}
                            onChange={(e) => setCropFilter(e.target.value)}
                        >
                            {uniqueCrops.map(crop => <option key={crop} value={crop}>{crop}</option>)}
                        </select>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow overflow-x-auto">
                    <table className="w-full table-auto">
                        <thead className="bg-gray-50 border-b-2 border-gray-200">
                            <tr>
                                {['Full Name', 'Phone', 'Aadhaar', 'Land Area', 'Crop Sown', 'Actions'].map(head => (
                                    <th key={head} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{head}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredFarmers.length > 0 ? filteredFarmers.map(farmer => (
                                <tr key={farmer.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{farmer.fullName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{farmer.phone}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{farmer.aadharNumber}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{farmer.landArea}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{farmer.cropSowing}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-4">
                                        <button onClick={() => handleEditClick(farmer)} className="text-blue-600 hover:text-blue-900 transition-colors" title="Edit"><FaEdit /></button>
                                        <button onClick={() => handleDeleteClick(farmer)} className="text-red-600 hover:text-red-900 transition-colors" title="Delete"><FaTrash /></button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" className="text-center py-10 text-gray-500">No farmers found matching your criteria.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                 
                 {/* Step 3: Replace the Link with a Button */}
                 <div className="text-center mt-6">
                      <button 
                        onClick={() => navigate(-1)} 
                        className="text-sm text-gray-600 hover:text-green-600 font-medium"
                      >
                        &larr; Go Back
                      </button>
                </div>
            </div>


            {showDeleteModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
                    <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-sm">
                        <h3 className="text-lg font-bold text-gray-900">Confirm Deletion</h3>
                        <p className="my-4 text-gray-600">Are you sure you want to delete the farmer "{farmerToDelete?.fullName}"? This action cannot be undone.</p>
                        <div className="flex justify-end space-x-4">
                            <button onClick={closeModal} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
                            <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">Delete</button>
                        </div>
                    </div>
                </div>
            )}

            {showEditModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
                    <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900">Edit Farmer Details</h3>
                            <button onClick={closeModal} className="text-gray-500 hover:text-gray-800"><FaTimes/></button>
                        </div>
                        <form onSubmit={handleSubmit(onUpdateFarmer)} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input {...register('fullName', { required: "Full name is required" })} className={`mt-1 w-full p-2 border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} rounded-md`}/>
                                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Phone</label>
                                <input {...register('phone', { required: "Phone number is required", pattern: { value: /^[0-9]{10}$/, message: "Must be 10 digits" } })} className={`mt-1 w-full p-2 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-md`}/>
                                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Land Area</label>
                                <input {...register('landArea', { required: "Land area is required" })} className={`mt-1 w-full p-2 border ${errors.landArea ? 'border-red-500' : 'border-gray-300'} rounded-md`}/>
                                {errors.landArea && <p className="text-red-500 text-sm mt-1">{errors.landArea.message}</p>}
                            </div>
                            <div className="flex justify-end space-x-4 pt-4 border-t">
                                <button type="button" onClick={closeModal} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FarmerDetails;