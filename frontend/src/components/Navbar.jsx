import React from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();


  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout");
      setUser(null);
      navigate("/");
    } catch (err) {
      console.error("Error logging out:", err);
    }
  };

  return (
    <nav className="bg-gray-800 text-white ">
      <div className="max-x-6xl mx-auto p-4 flex justify-between item-center">
        <Link to="/" className="font-bold text-xl">PERN auth</Link>
      <div>
        {user ? (
          <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">
            Logout
          </button>
        ) : (
          <>
          <Link to="/login" className="mx-2">Login</Link>
          <Link to="/register" className="mx-2">Register</Link>
          </>
        )}
      </div>
      </div>
    </nav>
  );
};

export default Navbar;