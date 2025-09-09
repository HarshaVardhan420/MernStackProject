import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FaSearch, FaEdit, FaTrash, FaDonate, FaPlus, FaTimes } from 'react-icons/fa';

// Mock Data
const initialDonors = [
  { id: 1, name: "Global Green Foundation", email: "contact@ggf.org", amount: 50000, date: "2025-05-20" },
  { id: 2, name: "Tech for Farmers LLC", email: "support@tff.dev", amount: 75000, date: "2025-04-15" },
  { id: 3, name: "Harvest Helpers Inc.", email: "info@hhelpers.com", amount: 25000, date: "2025-03-01" },
];

const ManageDonors = () => {
    const [donors, setDonors] = useState(initialDonors);
    const [filteredDonors, setFilteredDonors] = useState(initialDonors);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingDonor, setEditingDonor] = useState(null);

    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

    useEffect(() => {
        setFilteredDonors(
            donors.filter(donor => donor.name.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }, [searchTerm, donors]);

    const handleAddClick = () => {
        reset({ name: '', email: '', amount: '', date: new Date().toISOString().split('T')[0] });
        setEditingDonor(null);
        setShowModal(true);
    };

    const handleEditClick = (donor) => {
        setEditingDonor(donor);
        setValue('id', donor.id);
        setValue('name', donor.name);
        setValue('email', donor.email);
        setValue('amount', donor.amount);
        setValue('date', donor.date);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this donor record?")) {
            setDonors(donors.filter(d => d.id !== id));
        }
    };
    
    const onSubmit = (data) => {
        if (editingDonor) {
            setDonors(donors.map(d => d.id === editingDonor.id ? { ...d, ...data, amount: Number(data.amount) } : d));
        } else {
            const newDonor = { id: Date.now(), ...data, amount: Number(data.amount) };
            setDonors([...donors, newDonor]);
        }
        setShowModal(false);
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center"><FaDonate className="mr-3"/>Manage Donors</h1>
                    <button
                        onClick={handleAddClick}
                        className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                    >
                        <FaPlus className="mr-2" /> Add Donor
                    </button>
                </div>
                
                <div className="mb-4 p-4 bg-white rounded-lg shadow">
                    <div className="relative">
                        <FaSearch className="absolute top-3 left-3 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by donor name..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border rounded-md"
                        />
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow overflow-x-auto">
                    <table className="w-full table-auto">
                        <thead className="bg-gray-50 border-b-2">
                            <tr>
                                {['Donor Name', 'Email', 'Donation Amount (₹)', 'Date', 'Actions'].map(h => (
                                    <th key={h} className="p-3 text-left text-sm font-semibold">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filteredDonors.map(donor => (
                                <tr key={donor.id} className="hover:bg-gray-50 border-b">
                                    <td className="p-3">{donor.name}</td>
                                    <td className="p-3">{donor.email}</td>
                                    <td className="p-3">₹{Number(donor.amount).toLocaleString('en-IN')}</td>
                                    <td className="p-3">{donor.date}</td>
                                    <td className="p-3 space-x-4">
                                        <button onClick={() => handleEditClick(donor)} className="text-blue-600"><FaEdit/></button>
                                        <button onClick={() => handleDelete(donor.id)} className="text-red-600"><FaTrash/></button>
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
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
                    <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold">{editingDonor ? 'Edit Donor' : 'Add New Donor'}</h3>
                            <button onClick={() => setShowModal(false)}><FaTimes/></button>
                        </div>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div>
                                <label>Donor Name</label>
                                <input {...register('name', { required: true })} className={`w-full p-2 mt-1 border rounded-md ${errors.name && 'border-red-500'}`}/>
                                {errors.name && <p className="text-red-500 text-sm">Name is required</p>}
                            </div>
                            <div>
                                <label>Email</label>
                                <input type="email" {...register('email', { required: true })} className={`w-full p-2 mt-1 border rounded-md ${errors.email && 'border-red-500'}`}/>
                                {errors.email && <p className="text-red-500 text-sm">Email is required</p>}
                            </div>
                            <div>
                                <label>Donation Amount (₹)</label>
                                <input type="number" {...register('amount', { required: true, valueAsNumber: true })} className={`w-full p-2 mt-1 border rounded-md ${errors.amount && 'border-red-500'}`}/>
                                {errors.amount && <p className="text-red-500 text-sm">Amount is required</p>}
                            </div>
                            <div>
                                <label>Date</label>
                                <input type="date" {...register('date', { required: true })} className={`w-full p-2 mt-1 border rounded-md ${errors.date && 'border-red-500'}`}/>
                                {errors.date && <p className="text-red-500 text-sm">Date is required</p>}
                            </div>
                            <div className="flex justify-end space-x-4">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-200 rounded-md">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageDonors;