
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ userData }) {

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

  function handleLogin(e) {
    e.preventDefault();

    if (
      userData.email === loginData.email &&
      userData.password === loginData.password &&
      userData.email !== ""
    ) {

      alert("Login Successful!");

   alert("Login Successful!");

if (userData.role === "farmer") {
  alert("Login Successful!");
  navigate("/farmer-dashboard");
} else {
  alert("Login Successful! Buyer Dashboard coming soon.");
}

    } else {
      alert("Invalid email or password!");
    }
  }

  return (
    <div className="flex justify-center mt-10">
      <form onSubmit={handleLogin}
        className="w-96 p-8 shadow-lg rounded-xl">

        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={loginData.email}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={loginData.password}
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
