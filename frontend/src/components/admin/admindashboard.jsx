import React, { useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUsers, FaUserTie, FaDonate, FaSignOutAlt, FaTachometerAlt, FaRupeeSign, FaTractor, FaLeaf } from 'react-icons/fa';
import {
    ComposedChart, Bar, Line,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

// --- NEW DUMMY DATA FOR COMBINED CHART ---
// This data structure now includes monthly revenue and production for each crop.
const combinedMonthlyData = [
    { month: 'Jan', revenue: 380000, Wheat: 200, Rice: 150, Cotton: 100 },
    { month: 'Feb', revenue: 320000, Wheat: 180, Rice: 120, Cotton: 80 },
    { month: 'Mar', revenue: 450000, Wheat: 250, Rice: 130, Cotton: 70, Sugarcane: 100 },
    { month: 'Apr', revenue: 420000, Wheat: 210, Rice: 140, Cotton: 90, Sugarcane: 80 },
    { month: 'May', revenue: 510000, Wheat: 280, Rice: 160, Cotton: 120, Sugarcane: 50 },
    { month: 'Jun', revenue: 480000, Wheat: 260, Rice: 150, Cotton: 110, Sugarcane: 60 },
];

const AdminDashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(sessionStorage.getItem('user'));

    // --- DATA PROCESSING FOR KPIs ---
    const { totalProduction, totalRevenue, topCrop } = useMemo(() => {
        const productionSum = combinedMonthlyData.reduce((sum, item) => sum + (item.Wheat || 0) + (item.Rice || 0) + (item.Cotton || 0) + (item.Sugarcane || 0), 0);
        const revenueSum = combinedMonthlyData.reduce((sum, item) => sum + item.revenue, 0);
        
        // This logic can be more complex based on real data
        const topCropName = "Tea"; 

        return {
            totalProduction: productionSum,
            totalRevenue: revenueSum,
            topCrop: topCropName
        };
    }, []);

    // --- SECURITY AND LOGOUT LOGIC ---
    useEffect(() => {
        if (!user || user.role !== 'Admin') navigate('/login');
    }, [user, navigate]);

    if (!user || user.role !== 'Admin') return null;

    const handleLogout = () => {
        sessionStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navbar */}
            <header className="bg-gray-800 text-white shadow-lg sticky top-0 z-50">
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="font-bold text-xl tracking-wider">Admin Portal</div>
                        <div className="flex items-center space-x-6">
                            <Link to="/manage-managers" className="flex items-center text-sm font-medium text-gray-200 hover:text-white transition-colors"><FaUserTie className="mr-2" /> Managers</Link>
                            <Link to="/manage-farmers" className="flex items-center text-sm font-medium text-gray-200 hover:text-white transition-colors"><FaUsers className="mr-2" /> Farmers</Link>
                            <Link to="/manage-donors" className="flex items-center text-sm font-medium text-gray-200 hover:text-white transition-colors"><FaDonate className="mr-2" /> Donors</Link>
                            <button onClick={handleLogout} className="flex items-center text-sm font-medium text-gray-200 hover:text-white transition-colors"><FaSignOutAlt className="mr-2" /> Logout</button>
                        </div>
                    </div>
                </nav>
            </header>

            {/* Main Content */}
            <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 flex items-center">
                    <FaTachometerAlt className="mr-3" />
                    Admin Dashboard
                </h1>
                <p className="mt-2 text-gray-600">Welcome, {user.name}. View platform analytics below.</p>

                {/* --- KPI Cards --- */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div className="p-4 bg-white border rounded-lg shadow">
                        <FaRupeeSign className="text-3xl text-green-600 mx-auto mb-2"/>
                        <p className="text-sm text-gray-500">Revenue This Year</p>
                        <p className="text-2xl font-bold">₹{totalRevenue.toLocaleString('en-IN')}</p>
                    </div>
                     <div className="p-4 bg-white border rounded-lg shadow">
                        <FaTractor className="text-3xl text-blue-600 mx-auto mb-2"/>
                        <p className="text-sm text-gray-500">Production This Year</p>
                        <p className="text-2xl font-bold">{totalProduction.toLocaleString('en-IN')} Tons</p>
                    </div>
                    <div className="p-4 bg-white border rounded-lg shadow">
                        <FaLeaf className="text-3xl text-orange-500 mx-auto mb-2"/>
                        <p className="text-sm text-gray-500">Most Produced Crop</p>
                        <p className="text-2xl font-bold">{topCrop}</p>
                    </div>
                </div>
                
                {/* --- Combined Time Graph --- */}
                <div className="mt-8 bg-white p-6 rounded-lg shadow-lg">
                     <h3 className="font-bold text-lg text-gray-700 mb-4">This Year's Overview: Production & Revenue</h3>
                     <ResponsiveContainer width="100%" height={400}>
                        <ComposedChart
                            data={combinedMonthlyData}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis yAxisId="left" label={{ value: 'Production (Tons)', angle: -90, position: 'insideLeft' }} />
                            <YAxis yAxisId="right" orientation="right" label={{ value: 'Revenue (₹)', angle: 90, position: 'insideRight' }} tickFormatter={(value) => `${value/100000}L`} />
                            <Tooltip formatter={(value, name) => name === 'Revenue' ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value) : `${value} Tons`} />
                            <Legend />
                            
                            {/* Bars for Production, stacked */}
                            <Bar yAxisId="left" dataKey="Wheat" stackId="a" fill="#f59e0b" />
                            <Bar yAxisId="left" dataKey="Rice" stackId="a" fill="#84cc16" />
                            <Bar yAxisId="left" dataKey="Cotton" stackId="a" fill="#a3a3a3" />
                            <Bar yAxisId="left" dataKey="Sugarcane" stackId="a" fill="#8b5cf6" />
                            
                            {/* Line for Revenue */}
                            <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#1d4ed8" strokeWidth={3} />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;