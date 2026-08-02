import { Outlet, NavLink } from "react-router-dom";
import logo from "../../assets/ZMlogo.png";

function PrivateLayout({ currentUser, handleLogout }) {
  const linkClasses = ({ isActive }) =>
    isActive
      ? "py-2 px-2 rounded bg-black text-white font-semibold"
      : "py-2 px-2 rounded hover:bg-black/20";

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-amber-500 text-black flex flex-col p-4">
        <div className="flex flex-row gap-1.5 items-center mb-6">
          <img src={logo} alt="ZM QuickServe logo" className="w-10 h-10 rounded-full" />
          <h2 className="text-xl font-bold">ZM QuickServe</h2>
        </div>

        {/* Role-based navigation */}
        {currentUser?.role === "client" && (
          <>
            <NavLink to="/client-dashboard" className={linkClasses}>Dashboard</NavLink>
            <NavLink to="/services-list" className={linkClasses}>Services List</NavLink>
            <NavLink to="/client-service-requests" className={linkClasses}>Service Requests</NavLink>
          </>
        )}

        {currentUser?.role === "vendor" && (
          <>
            <NavLink to="/vendor-dashboard" className={linkClasses}>Dashboard</NavLink>
            <NavLink to="/vendor-services" className={linkClasses}>My Services</NavLink>
            <NavLink to="/vendor-request-management" className={linkClasses}>Service Requests</NavLink>
          </>
        )}

        {currentUser?.role === "admin" && (
          <>
            <NavLink to="/admin-dashboard" className={linkClasses}>Dashboard</NavLink>
            <NavLink to="/manage-users" className={linkClasses}>Manage Users</NavLink>
            <NavLink to="/admin-services" className={linkClasses}>Admin Services</NavLink>
            <NavLink to="/admin-request-management" className={linkClasses}>Admin Request Management</NavLink>
          </>
        )}

        <button
          onClick={handleLogout}
          className="mt-auto bg-white px-3 py-2 rounded hover:bg-red-600 hover:text-white"
        >
          Logout
        </button>
      </aside>

      {/* Main content */}
      <main className="flex grow p-6 bg-gray-100">
        <h1 className="text-2xl font-bold mb-4">
          Welcome <span className="text-yellow-900">{currentUser?.name}</span>{" "}
          <span className="text-base italic text-gray-600">({currentUser?.role})</span>
        </h1>
        <Outlet />
      </main>
    </div>
  );
}

export default PrivateLayout;
