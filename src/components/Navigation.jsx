
import { Link } from "react-router-dom";

function Navigation() {

  function handleHome() {
    console.log("Home page opened");
  }

  function handleRegister() {
    console.log("Register page opened");
  }

  function handleLogin() {
    console.log("Login page opened");
  }

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-md">

      <Link to="/" className="text-2xl font-bold text-green-700">
        DirectMarket
      </Link>

      <div className="flex gap-8 font-medium text-gray-700">

        <Link to="/" onClick={handleHome}
          className="hover:text-green-600">
          Home
        </Link>

        <Link to="/register" onClick={handleRegister}
          className="hover:text-green-600">
          Register
        </Link>

        <Link to="/login" onClick={handleLogin}
          className="hover:text-green-600">
          Login
        </Link>

      </div>

    </nav>
  );
}

export default Navigation;
