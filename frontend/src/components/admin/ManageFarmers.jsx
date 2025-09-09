import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FaSearch, FaEdit, FaTrash, FaFilter, FaUsers, FaTimes, FaUserPlus } from 'react-icons/fa';

// Mock Data
const allFarmers = [
    { id: 1, fullName: "Sunil Sharma", phone: "9876543210", aadharNumber: "123456789012", cropSowing: "Wheat", manager: "Meenakshi Yakkala" },
    { id: 2, fullName: "Anjali Verma", phone: "9876543211", aadharNumber: "234567890123", cropSowing: "Rice", manager: "Ravi Shankar" },
    { id: 3, fullName: "Rajesh Kumar", phone: "9876543212", aadharNumber: "345678901234", cropSowing: "Cotton", manager: "Meenakshi Yakkala" },
];

const ManageFarmers = () => {
    const [farmers, setFarmers] = useState(allFarmers);
    const [filteredFarmers, setFilteredFarmers] = useState(allFarmers);
    const [searchTerm, setSearchTerm] = useState('');
    const [cropFilter, setCropFilter] = useState('All');
    const [showModal, setShowModal] = useState(false);
    const [editingFarmer, setEditingFarmer] = useState(null);

    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

    useEffect(() => {
        let result = farmers;
        if (searchTerm) {
            result = result.filter(f => f.fullName.toLowerCase().includes(searchTerm.toLowerCase()));
        }
        if (cropFilter !== 'All') {
            result = result.filter(f => f.cropSowing === cropFilter);
        }
        setFilteredFarmers(result);
    }, [searchTerm, cropFilter, farmers]);

    const closeModal = () => {
        setShowModal(false);
        reset();
    };

    const handleAddClick = () => {
        setEditingFarmer(null);
        reset({ fullName: '', phone: '', aadharNumber: '', cropSowing: '', manager: '' });
        setShowModal(true);
    };

    const handleEditClick = (farmer) => {
        setEditingFarmer(farmer);
        setValue('id', farmer.id);
        setValue('fullName', farmer.fullName);
        setValue('phone', farmer.phone);
        setValue('aadharNumber', farmer.aadharNumber);
        setValue('cropSowing', farmer.cropSowing);
        setValue('manager', farmer.manager);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        if(window.confirm("Are you sure you want to delete this farmer?")) {
            setFarmers(farmers.filter(f => f.id !== id));
        }
    };
    
    const onSubmit = (data) => {
        if (editingFarmer) {
            setFarmers(farmers.map(f => f.id === editingFarmer.id ? { ...f, ...data } : f));
        } else {
            const newFarmer = { id: Date.now(), ...data };
            setFarmers([...farmers, newFarmer]);
        }
        closeModal();
    };

    const uniqueCrops = ['All', ...new Set(farmers.map(f => f.cropSowing))];

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-7xl mx-auto">
                 <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center"><FaUsers className="mr-3"/>Manage Farmers</h1>
                    <button onClick={handleAddClick} className="flex items-center py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                        <FaUserPlus className="mr-2"/>Add New Farmer
                    </button>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-4 p-4 bg-white rounded-lg shadow">
                    <div className="relative w-full sm:flex-1">
                        <FaSearch className="absolute top-3 left-3 text-gray-400" />
                        <input type="text" placeholder="Search by name..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-md"/>
                    </div>
                    <div className="relative w-full sm:w-auto">
                         <FaFilter className="absolute top-3 left-3 text-gray-400" />
                        <select value={cropFilter} onChange={e => setCropFilter(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-md appearance-none">
                            {uniqueCrops.map(crop => <option key={crop} value={crop}>{crop}</option>)}
                        </select>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow overflow-x-auto">
                    <table className="w-full table-auto">
                        <thead className="bg-gray-50 border-b-2">
                            <tr>
                                {['Full Name', 'Phone', 'Aadhaar', 'Crop Sown', 'Assigned Manager', 'Actions'].map(h => <th key={h} className="p-3 text-left text-sm font-semibold">{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {filteredFarmers.map(farmer => (
                                <tr key={farmer.id} className="hover:bg-gray-50 border-b">
                                    <td className="p-3">{farmer.fullName}</td>
                                    <td className="p-3">{farmer.phone}</td>
                                    <td className="p-3">{farmer.aadharNumber}</td>
                                    <td className="p-3">{farmer.cropSowing}</td>
                                    <td className="p-3">{farmer.manager}</td>
                                    <td className="p-3 space-x-4">
                                        <button onClick={() => handleEditClick(farmer)} className="text-blue-600"><FaEdit/></button>
                                        <button onClick={() => handleDelete(farmer.id)} className="text-red-600"><FaTrash/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <div className="text-center mt-6">
                    <Link to="/admin-dashboard" className="text-sm text-gray-600 hover:text-blue-600">&larr; Back to Admin Dashboard</Link>
                </div>
            </div>
            
            {showModal && (
                 <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4">
                    <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold">{editingFarmer ? 'Edit Farmer' : 'Add New Farmer'}</h3>
                            <button onClick={closeModal}><FaTimes/></button>
                        </div>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                             <div>
                                <label>Full Name</label>
                                <input {...register('fullName', { required: true })} className={`w-full p-2 mt-1 border rounded-md ${errors.fullName && 'border-red-500'}`}/>
                            </div>
                            <div>
                                <label>Phone</label>
                                <input type="tel" {...register('phone', { required: true })} className={`w-full p-2 mt-1 border rounded-md ${errors.phone && 'border-red-500'}`}/>
                            </div>
                            <div>
                                <label>Aadhaar Number</label>
                                <input {...register('aadharNumber', { required: true })} className={`w-full p-2 mt-1 border rounded-md ${errors.aadharNumber && 'border-red-500'}`}/>
                            </div>
                            <div>
                                <label>Crop Sown</label>
                                <input {...register('cropSowing', { required: true })} className={`w-full p-2 mt-1 border rounded-md ${errors.cropSowing && 'border-red-500'}`}/>
                            </div>
                            <div>
                                <label>Assigned Manager</label>
                                <input {...register('manager', { required: true })} className={`w-full p-2 mt-1 border rounded-md ${errors.manager && 'border-red-500'}`}/>
                            </div>
                            <div className="flex justify-end space-x-4">
                                <button type="button" onClick={closeModal} className="px-4 py-2 bg-gray-200 rounded-md">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageFarmers;