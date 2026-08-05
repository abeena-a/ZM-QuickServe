import { Outlet, Link, useNavigate } from "react-router-dom";

export default function VendorApp() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // clear auth state if needed
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-green-700 text-white flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold p-4">ZM QuickServe</h2>
          <nav className="flex flex-col space-y-2 px-4">
            <Link to="/vendor/vendor-dashboard" className="hover:bg-green-600 p-2 rounded">
              Dashboard
            </Link>
            <Link to="/vendor/vendor-services" className="hover:bg-green-600 p-2 rounded">
              Services
            </Link>
            <Link to="/vendor/vendor-requests" className="hover:bg-green-600 p-2 rounded">
              Client Requests
            </Link>
          </nav>
        </div>
        <div className="p-4 border-t border-green-600">
          <p className="font-semibold">Vendor</p>
          <button
            onClick={handleLogout}
            className="mt-2 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
