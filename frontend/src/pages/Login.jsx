
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  function handleChange(e) {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  }

  const handleLogin= async (e)=> {
    e.preventDefault();

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

    try {
      const response = await axios.post(apiUrl + "/users/login", loginData);

      if (response.data.success === true) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        alert("Login Successful!");

        if (response.data.user.role === "farmer") {
          navigate("/farmer-dashboard");
        } else {
          alert("Buyer Dashboard coming soon.");
        }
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
      <form onSubmit={handleLogin}
        className="w-96 p-8 shadow-lg rounded-xl">

        <h2 className="text-2xl font-bold text-center mb-6 text-green-700">
         Welcome Back!
        </h2>
        <input
          type="email"name="email"placeholder="Enter Email"value={loginData.email}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <input
          type="password"name="password"placeholder="Enter Password"value={loginData.password}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-3 rounded-lg"
        >
          Login
        </button>

      </form>
    </div>
  );
}

export default Login;
