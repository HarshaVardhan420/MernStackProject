import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Layout and Error Components
import RootLayout from './components/RootLayout';
import Error from './components/Error';
import Home from './components/Home';

import Market from './components/Market';

// Manager Components
import ManagerDashboard from './components/manager/ManagerDashboard';
import ManagerRegister from './components/manager/ManagerRegister';
import ManagerLogin from './components/manager/ManagerLogin';
import AddFarmer from './components/manager/AddFarmer';
import FarmerDetails from './components/manager/FarmerDetails'; // Import the new component



// Farmer Components
import FarmerLogin from './components/FarmerLogin';
import FarmerSignup from './components/FarmerSign';
import FarmerLivestock from './components/FarmerLivestock';

//PaymentServices.jsx
import PaymentServices from './components/PaymentServices';

//admin pages
import AdminDashboard from './components/admin/admindashboard';
import ManageDonors from './components/admin/ManageDonors';
import ManageFarmers from './components/admin/ManageFarmers';
import ManageManagers from './components/admin/ManageManagers';

const router = createBrowserRouter([

  // Group 1: Routes that use the RootLayout (with navbar/header etc.)

  {
    path: '/',
    element: <RootLayout />,
    errorElement: <Error />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/register', element: <ManagerRegister /> },
      { path: '/login', element: <ManagerLogin /> },
      { path: '/farmer-signup', element: <FarmerSignup /> },
      { path: '/farmers-login', element: <FarmerLogin /> },
    ],
  },
  // --- Group 2: Standalone routes WITHOUT the main navbar ---

  {
    path: '/manager-dashboard',
    element: <ManagerDashboard />,
  },
  {
    path: '/add-farmer',
    element: <AddFarmer />,
  },
  {
    path: '/farmer-details', // Added the new route
    element: <FarmerDetails />,
  },

]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;