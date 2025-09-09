import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FaSearch, FaEdit, FaTrash, FaTimes, FaUserPlus, FaUserTie } from 'react-icons/fa';

const initialManagers = [
    { id: 1, name: "Meenakshi Yakkala", email: "meenakshi@example.com", phone: "9876543210", farmerCount: 12 },
    { id: 2, name: "Ravi Shankar", email: "ravi@example.com", phone: "9876543211", farmerCount: 8 },
    { id: 3, name: "Priya Desai", email: "priya@example.com", phone: "9876543212", farmerCount: 15 },
];

const ManageManagers = () => {
    const [managers, setManagers] = useState(initialManagers);
    const [filteredManagers, setFilteredManagers] = useState(initialManagers);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingManager, setEditingManager] = useState(null);

    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

    useEffect(() => {
        const result = managers.filter(manager =>
            manager.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            manager.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredManagers(result);
    }, [searchTerm, managers]);

    const closeModal = () => {
        setShowModal(false);
        reset(); // Reset form when modal is closed
    };

    const handleAddClick = () => {
        setEditingManager(null);
        reset({ name: '', email: '', phone: '' }); // Reset with default values
        setShowModal(true);
    };

    const handleEditClick = (manager) => {
        setEditingManager(manager);
        setValue('id', manager.id);
        setValue('name', manager.name);
        setValue('email', manager.email);
        setValue('phone', manager.phone);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this manager?")) {
            setManagers(managers.filter(m => m.id !== id));
        }
    };
    
    const onSubmit = (data) => {
        if (editingManager) {
            setManagers(managers.map(m => m.id === editingManager.id ? { ...m, ...data } : m));
        } else {
            const newManager = { id: Date.now(), ...data, farmerCount: 0 };
            setManagers([...managers, newManager]);
        }
        closeModal(); // Use closeModal to reset the form
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center"><FaUserTie className="mr-3"/>Manage Managers</h1>
                    <button onClick={handleAddClick} className="flex items-center py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                        <FaUserPlus className="mr-2"/>Add New Manager
                    </button>
                </div>
                
                <div className="mb-4 p-4 bg-white rounded-lg shadow">
                    <div className="relative">
                        <FaSearch className="absolute top-3 left-3 text-gray-400" />
                        <input type="text" placeholder="Search by name or email..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-md"/>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow overflow-x-auto">
                    <table className="w-full table-auto">
                        <thead className="bg-gray-50 border-b-2">
                            <tr>
                                {['Name', 'Email', 'Phone', 'Farmers Managed', 'Actions'].map(h => <th key={h} className="p-3 text-left text-sm font-semibold">{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {filteredManagers.map(manager => (
                                <tr key={manager.id} className="hover:bg-gray-50 border-b">
                                    <td className="p-3">{manager.name}</td>
                                    <td className="p-3">{manager.email}</td>
                                    <td className="p-3">{manager.phone}</td>
                                    <td className="p-3">{manager.farmerCount}</td>
                                    <td className="p-3 space-x-4">
                                        <button onClick={() => handleEditClick(manager)} className="text-blue-600"><FaEdit/></button>
                                        <button onClick={() => handleDelete(manager.id)} className="text-red-600"><FaTrash/></button>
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
                            <h3 className="text-lg font-bold">{editingManager ? 'Edit Manager' : 'Add New Manager'}</h3>
                            <button onClick={closeModal}><FaTimes/></button>
                        </div>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div>
                                <label>Full Name</label>
                                <input {...register('name', { required: true })} className={`w-full p-2 mt-1 border rounded-md ${errors.name && 'border-red-500'}`}/>
                            </div>
                            <div>
                                <label>Email</label>
                                <input type="email" {...register('email', { required: true })} className={`w-full p-2 mt-1 border rounded-md ${errors.email && 'border-red-500'}`}/>
                            </div>
                            <div>
                                <label>Phone</label>
                                <input type="tel" {...register('phone', { required: true })} className={`w-full p-2 mt-1 border rounded-md ${errors.phone && 'border-red-500'}`}/>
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

export default ManageManagers;