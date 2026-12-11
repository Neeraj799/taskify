import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    isActive ? "text-blue-500 font-semibold" : "text-zinc-300 hover:text-white";

  return (
    <nav className="border-b border-zinc-800 bg-zinc-950">
      <div className="mx-auto flex items-center justify-between px-10 py-4">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          Taskify
        </Link>

        <div className="flex gap-6">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/add" className={linkClass}>
            Add Todo
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
