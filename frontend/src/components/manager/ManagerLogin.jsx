import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { FaEnvelope, FaLock } from 'react-icons/fa';

const schema = yup.object().shape({
  email: yup.string().email('Must be a valid email').required('Email is required'),
  password: yup.string().required('Password is required'),
});

const ManagerLogin = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onLoginSubmit = (data) => {
    // This is the logic that handles the redirection
    if (data.email === 'admin@gmail.com' && data.password === 'admin') {
      // If credentials match Admin, create admin session and navigate
      const adminUserData = {
        name: 'Admin User',
        email: data.email,
        role: 'Admin',
      };
      sessionStorage.setItem('user', JSON.stringify(adminUserData));
      navigate('/admin-dashboard');
    } else {
      // For any other credentials, treat as a Manager
      const managerUserData = {
        name: 'Meenakshi Yakkala',
        email: data.email,
        phoneNumber: '9876543210',
        role: 'Manager',
      };
      sessionStorage.setItem('user', JSON.stringify(managerUserData));
      navigate('/manager-dashboard');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800"> Login</h2>

        <form onSubmit={handleSubmit(onLoginSubmit)} className="space-y-4">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <FaEnvelope className="text-gray-400" />
            </span>
            <input
              {...register('email')}
              type="email"
              placeholder="Email"
              className={`w-full pl-10 pr-3 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-green-500`}
            />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
          </div>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <FaLock className="text-gray-400" />
            </span>
            <input
              {...register('password')}
              type="password"
              placeholder="Password"
              className={`w-full pl-10 pr-3 py-2 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-green-500`}
            />
            {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
          </div>
          <button
            type="submit"
            className="w-full px-4 py-2 font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 !mt-6"
          >
            Login
          </button>
        </form>
        <p className="mt-6 text-sm text-center text-gray-600">
          Manager?{' '}
          <Link to="/register" className="font-medium text-green-600 hover:text-green-700 hover:underline">
            Register Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ManagerLogin;