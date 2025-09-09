import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaUser } from "react-icons/fa";

const Header = () => {
  return (
    <header className="bg-green-600 shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Home Icon on the Left */}
          <div className="flex-shrink-0 text-white text-2xl">
            <Link to="/">
              <FaHome className="hover:text-yellow-300 transition duration-200" />
            </Link>
          </div>

          {/* Navigation Links on the Right */}
          <div className="flex space-x-6 text-white items-center">
          <Link
            to="/register"
            className="hover:text-yellow-300 transition duration-200 text-lg font-medium"
          >
            Manager
          </Link>

            <Link
              to="/farmer-signup"
              className="hover:text-yellow-300 transition duration-200 text-lg font-medium"
            >
              Farmers 
            </Link>
            <Link
              to="/market"
              className="hover:text-yellow-300 transition duration-200 text-lg font-medium"
            >
              Market
            </Link>
            {/* <Link to="/profile">
              <FaUser className="text-2xl hover:text-yellow-300 transition duration-200" />
            </Link> */}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
