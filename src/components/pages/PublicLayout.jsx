import { Outlet, NavLink } from "react-router-dom";
import logo from "../../assets/ZMlogo.png";

function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-amber-500 h-14 flex items-center px-6 justify-between">
        <img src={logo} alt="ZM QuickServe logo" className="w-10 rounded-full" />
        <nav className="flex space-x-4">
          <NavLink to="/" className="font-bold">Home</NavLink>
          <NavLink to="/register" className="font-bold">Register</NavLink>
          <NavLink to="/login" className="font-bold">Login</NavLink>
        </nav>
      </header>
      <main className="flex grow">
        <Outlet />
      </main>
      <footer className="bg-gray-800 text-white text-center py-4 mt-20">
        <p>&copy; 2026 ZM QuickServe. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default PublicLayout;
