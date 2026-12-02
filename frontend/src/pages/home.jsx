
import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  function handleRegister() {
    navigate("/register");
  }

  function handleLogin() {
    navigate("/login");
  }

  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold text-green-700">
        Welcome to DirectMarket!!
      </h1>

      <p className="mt-4 text-gray-600">
        Connecting Farmers Directly with Buyers.
      </p>

      <button
        onClick={handleRegister}
        className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg"
      >
        Get Started
      </button>

      <button
        onClick={handleLogin}
        className="mt-6 ml-4 border border-green-600 text-green-700 px-6 py-3 rounded-lg"
      >
        Login
      </button>
    </div>
  );
}

export default Home;
