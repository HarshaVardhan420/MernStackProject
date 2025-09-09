import React from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';


import bcrypt from 'bcryptjs';
import { FaUser, FaEnvelope, FaLock, FaPhone } from 'react-icons/fa';
import { registerManager } from '../../api'; // ✅ Make sure the path is correct

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Must be a valid email').required('Email is required'),
  password: yup.string().min(8, 'Password must be at least 8 characters').required('Password is required'),
  reenterPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Please confirm your password'),
  phoneNumber: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits')
    .required('Phone number is required'),
});

const ManagerRegister = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onRegisterSubmit = async (data) => {
    const hashedPassword = bcrypt.hashSync(data.password, 10);
    const hashedReenterPassword = bcrypt.hashSync(data.reenterPassword, 10);
    
    const submitData = {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      reenterPassword: hashedReenterPassword,
      phoneNumber: data.phoneNumber,
    };

    try {
      const response = await registerManager(submitData);
      console.log('✅ Registration Response:', response.data);
      alert('Registration successful!');
    } catch (error) {
      console.error('❌ Registration Error:', error.response?.data || error.message);
      alert('Registration failed!');
    }

  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-4 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800">Manager Register</h2>

        <form onSubmit={handleSubmit(onRegisterSubmit)} className="space-y-3">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <FaUser className="text-gray-400" />
            </span>
            <input
              {...register('name')}
              placeholder="Name"
              className={`w-full pl-10 pr-3 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-green-500`}
            />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
          </div>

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

          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <FaLock className="text-gray-400" />
            </span>
            <input
              {...register('reenterPassword')}
              type="password"
              placeholder="Re-enter Password"
              className={`w-full pl-10 pr-3 py-2 border ${errors.reenterPassword ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-green-500`}
            />
            {errors.reenterPassword && <p className="mt-1 text-sm text-red-500">{errors.reenterPassword.message}</p>}
          </div>

          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <FaPhone className="text-gray-400" />
            </span>
            <input
              {...register('phoneNumber')}
              type="tel"
              placeholder="Phone Number"
              className={`w-full pl-10 pr-3 py-2 border ${errors.phoneNumber ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-green-500`}
            />
            {errors.phoneNumber && <p className="mt-1 text-sm text-red-500">{errors.phoneNumber.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 !mt-6"
          >
            Register
          </button>
        </form>

        <div className="relative flex items-center justify-center my-4">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-4 text-sm font-medium text-gray-500">OR</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Optional Google Login
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
            useOneTap
          />
        </div> */}


        <p className="mt-4 text-sm text-center text-gray-600">
          Have an account?{' '}
          <Link to="/login" className="font-medium text-green-600 hover:text-green-700 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ManagerRegister;
