import { Outlet, NavLink } from "react-router-dom";
import logo from "../../assets/ZMlogo.png";

function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="bg-amber-500 h-14 flex items-center px-6">
        <div className="flex items-center space-x-6 w-full justify-between">
          {/* Logo */}
          <img src={logo} alt="ZM QuickServe logo" className="w-10 rounded-full" />

          {/* Left links */}
          <nav className="flex space-x-4">
            <NavLink to="/" className={({ isActive }) => isActive ? "font-bold underline" : "font-bold"}>Home</NavLink>
            <NavLink to="/team" className={({ isActive }) => isActive ? "font-bold underline" : "font-bold"}>Team</NavLink>
            <NavLink to="/projects" className={({ isActive }) => isActive ? "font-bold underline" : "font-bold"}>Projects</NavLink>
            <NavLink to="/reports" className={({ isActive }) => isActive ? "font-bold underline" : "font-bold"}>Reports</NavLink>
          </nav>

          {/* Right links */}
          <nav className="flex space-x-4">
            <NavLink to="/register" className={({ isActive }) => isActive ? "font-bold underline" : "font-bold"}>Register</NavLink>
            <NavLink to="/login" className={({ isActive }) => isActive ? "font-bold underline" : "font-bold"}>Login</NavLink>
          </nav>
        </div>
      </header>

      {/* Page content */}
      <main className="flex grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-4 mt-20">
        <p>&copy; 2026 ZM QuickServe. All rights reserved.</p>
        <p className="text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores atque voluptatibus animi temporibus tempora dicta mollitia perspiciatis id hic voluptatem.</p>
      </footer>
    </div>
  );
}

export default Layout;
