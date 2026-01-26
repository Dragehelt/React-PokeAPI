import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <NavLink
          to="/"
          className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
        >
          <div className="text-white text-2xl font-bold">PokeAPI</div>
        </NavLink>
        <div>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-green-300 hover:text-green-400 px-3 py-2 rounded-md text-lg font-medium"
                : "text-gray-300 hover:text-green-300 px-3 py-2 rounded-md text-lg font-medium"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/pokemons"
            className={({ isActive }) =>
              isActive
                ? "text-green-300 hover:text-green-400 px-3 py-2 rounded-md text-lg font-medium"
                : "text-gray-300 hover:text-green-300 px-3 py-2 rounded-md text-lg font-medium"
            }
          >
            Pokemon Page
          </NavLink>
          <NavLink
            to="/search"
            className={({ isActive }) =>
              isActive
                ? "text-green-300 hover:text-green-400 px-3 py-2 rounded-md text-lg font-medium"
                : "text-gray-300 hover:text-green-300 px-3 py-2 rounded-md text-lg font-medium"
            }
          >
            Search
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
