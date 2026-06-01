import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = ({ setUser }) => {

    const [form, setForm] = React.useState({
        nama: "",
        email: "",
        password: ""
    });
    const [error, setError] = React.useState("");
    const navigate = useNavigate();

// fungsionalitas untuk mengirim formulir register ke backend
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // kirim data register ke backend
            const response = await axios.post("/api/auth/register", form);
            setUser(response.data.user);
            navigate("/");
        } catch (err) {
            setError("Registration failed");
        }
    };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
        <form className="bg-white p-6 rounded shadow-md w-full max-w-lg" onSubmit={handleSubmit}>
            <h2 className="text-2xl mb-6 font-bold text-center text-gray-800">Register</h2>
            {error && <p className="text-red-500 mb-3">{error}</p>}

            <input 
            type="text" 
            placeholder="Name" 
            className="border p-2 w-full mb-3" 
            value={form.nama} 
            onChange={(e) => setForm({...form, nama: e.target.value})} 
            />

            <input 
            type="email" 
            placeholder="Email" 
            className="border p-2 w-full mb-3" 
            value={form.email} 
            onChange={(e) => setForm({...form, email: e.target.value})} 
            />

            <input 
            type="password" 
            placeholder="Password" 
            className="border p-2 w-full mb-3" 
            value={form.password}
            onChange={(e) => setForm({...form, password: e.target.value})} 
            />

            <button className="bg-blue-500 text-white p-2 w-full">Register</button>
        </form>
    </div>
  )
}

export default Register;
