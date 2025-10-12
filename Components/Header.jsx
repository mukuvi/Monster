import { Link, NavLink } from "react-router";
export const Header = () => {
  return (
    <div>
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
            </NavLink>{" "}
            <NavLink
              to="go-monster"
              className="text-gray-600 hover:text-blue-600 px-4"
            >
              Login
            </NavLink>
          </nav>
        </div>
      </header>
    </div>
  );
};
