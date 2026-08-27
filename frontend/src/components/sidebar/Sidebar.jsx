import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-56 bg-gray-900 text-white min-h-screen">
      <h2 className="text-xl font-bold p-4">Employee App</h2>

      <nav className="flex flex-col gap-2 px-2">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `p-3 rounded hover:bg-gray-800 ${isActive ? 'bg-gray-800' : ''}`
          }
        >
          Dashboard
        </NavLink>
        <NavLink 
          to="/team"
          className={({ isActive }) => 
            `p-3 rounded hover:bg-gray-800 ${isActive ? 'bg-gray-800' : ''}`
          }
        >
          Team
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
