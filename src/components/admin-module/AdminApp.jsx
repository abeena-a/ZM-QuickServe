import { Outlet, Link, useNavigate } from "react-router-dom";

export default function AdminApp() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-purple-700 text-white flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold p-4">ZM QuickServe</h2>
          <nav className="flex flex-col space-y-2 px-4 hover:text-white">
            <Link to="/admin/admin-dashboard" >Dashboard</Link>
            <Link to="/admin/manage-users">Manage Users</Link>
            <Link to="/admin/admin-services">Services</Link>
            <Link to="/admin/service-requests">Service Requests</Link>
          </nav>
        </div>
        <div className="p-4 border-t border-purple-600">
          <p className="font-semibold">Admin</p>
          <button
            onClick={handleLogout}
            className="mt-2 bg-red-500 px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <Outlet /> {/* ✅ child routes render here */}
      </main>
    </div>
  );
}
