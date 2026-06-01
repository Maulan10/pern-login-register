import React from "react";
import { Link } from "react-router-dom";

const Home = ({ user, error }) => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg text-center">
        {error && error !== null && <p className="text-red-500">{error}</p>}
        {user ? (
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Welcome, {user.nama}!</h2>
            <p className="text-gray-600">You are logged in with the email: {user.email}</p>
          </div>
        ) : (
          <div>
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Welcome to the PERN auth app. Please login or register.</h2>
            <div className="flex flex-col space-y-4">
              <Link to="/login" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium p-3 rounded-md">
                Login
              </Link>
              <Link to="/register" className="w-full bg-green-200 hover:bg-green-300 text-gray-800 font-medium p-3 rounded-md">
                Register
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;