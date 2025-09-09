import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { 
    FaUserCircle, FaEnvelope, FaPhone, FaEdit, FaKey, FaSignOutAlt, 
    FaUserPlus, FaUsers, FaTimes 
} from 'react-icons/fa';
import { 
    PieChart, Pie, Cell, Tooltip, Legend, 
    LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer 
} from 'recharts';

// --- DUMMY DATA ---
const dummyFarmerData = [
    { name: "Sunil Sharma", cropSowing: "Wheat" },
    { name: "Anjali Verma", cropSowing: "Rice" },
    { name: "Rajesh Kumar", cropSowing: "Cotton" },
    { name: "Priya Singh", cropSowing: "Sugarcane" },
    { name: "Amit Patel", cropSowing: "Wheat" },
    { name: "Kavita Reddy", cropSowing: "Pulses" },
    { name: "Manoj Desai", cropSowing: "Wheat" },
    { name: "Sneha Patil", cropSowing: "Rice" },
    { name: "Vikram Rathod", cropSowing: "Cotton" },
    { name: "Geeta Joshi", cropSowing: "Wheat" },
];

const dummyProductionData = [
  { year: '2021', production: 4000 },
  { year: '2022', production: 3000 },
  { year: '2023', production: 5000 },
  { year: '2024', production: 4500 },
  { year: '2025', production: 6200 },
];

const ManagerDashboard = () => {
    // --- All hooks are now at the top level, before any conditions ---
    const location = useLocation();
    const navigate = useNavigate();
    
    const [user, setUser] = useState(() => JSON.parse(sessionStorage.getItem('user')) || location.state?.user);
    const [showEditModal, setShowEditModal] = useState(false);
    const [isProfileMenuOpen, setProfileMenuOpen] = useState(false); // MOVED TO THE TOP
    
    const profileMenuRef = useRef(null);
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();

    // --- EFFECTS ---
    useEffect(() => {
        if (!user) {
            navigate('/login');
        } else {
            setValue('name', user.name);
            setValue('email', user.email);
            setValue('phoneNumber', user.phoneNumber);
        }
    }, [user, navigate, setValue]);
    
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
                setProfileMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [profileMenuRef]);

    // --- DATA PROCESSING FOR CHARTS ---
    const cropDistributionData = useMemo(() => {
        const cropCounts = dummyFarmerData.reduce((acc, farmer) => {
            acc[farmer.cropSowing] = (acc[farmer.cropSowing] || 0) + 1;
            return acc;
        }, {});

        return Object.keys(cropCounts).map(crop => ({
            name: crop,
            value: cropCounts[crop]
        }));
    }, []);

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF'];
    
    // --- Early return for non-authenticated users ---
    // This is now safe because all hooks have already been called above.
    if (!user) return null;

    // --- HANDLERS ---
    const handleLogout = () => {
        sessionStorage.removeItem('user');
        navigate('/login');
    };

    const onUpdateProfile = (data) => {
        const updatedUser = { ...user, name: data.name, email: data.email };
        setUser(updatedUser);
        sessionStorage.setItem('user', JSON.stringify(updatedUser));
        setShowEditModal(false);
        alert("Profile updated successfully!");
    };

    // --- NAVBAR COMPONENT ---
    const Navbar = () => (
        <header className="bg-green-600 text-white shadow-md sticky top-0 z-50">
            <nav className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="font-bold text-xl">Manager Portal</div>
                    <div className="flex items-center space-x-6">
                        <Link to="/farmer-details" className="hover:text-gray-200 flex items-center text-sm font-medium">
                            <FaUsers className="mr-2" /> Farmer Details
                        </Link>
                        <Link to="/add-farmer" className="hover:text-gray-200 flex items-center text-sm font-medium">
                            <FaUserPlus className="mr-2" /> Add Farmer
                        </Link>
                        
                        <div className="relative" ref={profileMenuRef}>
                            <button onClick={() => setProfileMenuOpen(!isProfileMenuOpen)} className="text-2xl rounded-full hover:bg-green-700 p-1">
                                <FaUserCircle />
                            </button>
                            
                            {isProfileMenuOpen && (
                                <div className="absolute right-0 mt-2 w-64 bg-white rounded-md shadow-lg py-2 z-50 text-gray-800">
                                    <div className="px-4 py-2 border-b">
                                        <p className="font-bold text-sm">{user.name}</p>
                                        <p className="text-xs text-gray-500">{user.email}</p>
                                    </div>
                                    <button
                                        onClick={() => { setShowEditModal(true); setProfileMenuOpen(false); }}
                                        className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center"
                                    >
                                        <FaEdit className="mr-3 text-gray-500" /> Edit Profile
                                    </button>
                                    <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center">
                                        <FaKey className="mr-3 text-gray-500" /> Change Password
                                    </button>
                                    <div className="border-t my-1"></div>
                                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center text-red-600">
                                        <FaSignOutAlt className="mr-3" /> Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );

    return (
        <>
            <div className="min-h-screen bg-gray-100">
                <Navbar />
                <main className="p-4 sm:p-6 md:p-8">
                    <div className="max-w-7xl mx-auto">
                        <h1 className="text-3xl font-bold text-gray-800">Welcome, {user.name.split(' ')[0]}!</h1>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                            
                            <div className="bg-white p-6 rounded-lg shadow-md">
                                <h3 className="font-bold text-lg text-gray-700 mb-4">Crop Distribution</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <PieChart>
                                        <Pie data={cropDistributionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8">
                                            {cropDistributionData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow-md">
                                <h3 className="font-bold text-lg text-gray-700 mb-4">Yearly Production (in Tons)</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <LineChart data={dummyProductionData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="year" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Line type="monotone" dataKey="production" stroke="#00C49F" strokeWidth={2} activeDot={{ r: 8 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {showEditModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
                    <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-gray-900">Edit Your Profile</h3>
                            <button onClick={() => setShowEditModal(false)} className="text-gray-500 hover:text-gray-800"><FaTimes /></button>
                        </div>
                        <form onSubmit={handleSubmit(onUpdateProfile)} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input {...register('name', { required: "Name is required" })} className={`mt-1 w-full p-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-md`}/>
                                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                                <input {...register('email', { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" } })} className={`mt-1 w-full p-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-md`}/>
                                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Phone Number (Cannot be changed)</label>
                                <input {...register('phoneNumber')} className="mt-1 w-full p-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed" disabled />
                            </div>
                            <div className="flex justify-end space-x-4 pt-4 mt-4 border-t">
                                <button type="button" onClick={() => setShowEditModal(false)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default ManagerDashboard;