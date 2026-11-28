
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Home from "./pages/home";
import Login from "./pages/Login";
import Register from "./pages/register";
import FarmerDashboard from "./pages/FarmerDashboard";

function App() {
  const [userData, setUserData] = useState({ name: "", email: "", password: "", role: "" });

  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login userData={userData} />} />
        <Route path="/register" element={<Register setUserData={setUserData} />} />
        <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


