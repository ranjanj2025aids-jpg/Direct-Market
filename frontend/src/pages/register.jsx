import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();
  const [registerData, setRegisterData] = useState({ name: "", email: "", password: "", role: "farmer" });

  
  function handleChange(e) {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  }

  async function handleRegister(e) {
    e.preventDefault();

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

    try {
      const response = await axios.post(apiUrl + "/users/register", registerData);

      if (response.data.success === true) {
        alert("Registration Successful!");
        navigate("/login");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Could not connect to the server.");
      }
    }
  }

  return (
    <div className="flex justify-center mt-10">
      <form onSubmit={handleRegister} className="w-96 p-8 shadow-lg rounded-xl">
        <h2 className="text-2xl font-bold text-center mb-6">Register</h2>

        <label htmlFor="name">Name</label>
        <input id="name" type="text" name="name" placeholder="Enter Name" value={registerData.name} onChange={handleChange} className="w-full border p-3 rounded-lg mb-4" required />

        <label htmlFor="email">Email</label>
        <input id="email" type="email" name="email" placeholder="Enter Email" value={registerData.email} onChange={handleChange} className="w-full border p-3 rounded-lg mb-4" required />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" name="password" placeholder="Enter Password" value={registerData.password} onChange={handleChange} className="w-full border p-3 rounded-lg mb-4" required />

        <label htmlFor="role">Register As</label>
        <select id="role" name="role" value={registerData.role} onChange={handleChange} className="w-full border p-3 rounded-lg mb-4">
          <option value="farmer">Farmer</option>
          <option value="buyer">Buyer</option>
        </select>

        <button type="submit" className="w-full bg-green-600 text-white p-3 rounded-lg">Register</button>
        <p className="text-center mt-4">Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}

export default Register;