import { Link, NavLink } from "react-router-dom";

export const Header = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          Monster Studio
        </Link>

        <nav>
          <NavLink
            to="/buy-gift"
            className="text-gray-600 hover:text-blue-600 px-4"
          >
            Gift
          </NavLink>
          <NavLink
            to="/monster-order"
            className="text-gray-600 hover:text-blue-600 px-4"
          >
            Monster Order
          </NavLink>

          {user ? (
            <NavLink
              to="/profile"
              className="text-gray-600 hover:text-blue-600 px-4"
            >
              Profile
            </NavLink>
          ) : (
            <>
              <NavLink
                to="/login"
                className="text-gray-600 hover:text-blue-600 px-4"
              >
                Login
              </NavLink>
              {/* <NavLink
                to="/register"
                className="text-gray-600 hover:text-blue-600 px-4"
              >
                Sign Up
              </NavLink> */}
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
