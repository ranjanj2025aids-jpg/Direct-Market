
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register({ setUserData }) {

  const navigate = useNavigate();

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    role: "farmer"
  });

  function handleChange(e) {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value
    });
  }

  function handleRegister(e) {
    e.preventDefault();

    setUserData(registerData);

    alert("Registration Successful!");

    navigate("/login");
  }

  return (
    <div className="flex justify-center mt-10">
      <form onSubmit={handleRegister}
        className="w-96 p-8 shadow-lg rounded-xl">

        <h2 className="text-2xl font-bold text-center mb-6">
          Register
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={registerData.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={registerData.email}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={registerData.password}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <select
          name="role"
          value={registerData.role}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
        >
          <option value="farmer">Farmer</option>
          <option value="buyer">Buyer</option>
        </select>

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-3 rounded-lg"
        >
          Register
        </button>

        <p className="text-center mt-4">
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </form>
    </div>
  );
}

export default Register;
