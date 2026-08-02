import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";


import ProtectedRoute from "./components/pages/ProtectedRoute";
import Home from "./components/pages/Home";
import Register from "./components/pages/Register";
import Login from "./components/pages/Login";
import PrivateLayout from "./components/pages/PrivateLayout";
import PublicLayout from "./components/pages/PublicLayout";


import VendorDashboard from "./components/vendor-module/VendorDashboard";
import VendorServices from "./components/vendor-module/VendorServices";
import VendorRequestManagement from "./components/vendor-module/VendorRequestManagement";


import AdminDashboard from "./components/admin-module/AdminDashboard";
import ManageUsers from "./components/admin-module/ManageUsers"
import AdminRequestManagement from "./components/admin-module/AdminRequestManagement";
import AdminServices from "./components/admin-module/AdminServices";


import ClientDashboard from "./components/client-module/ClientDashboard";
import ClientServiceRequests from "./components/client-module/ClientServiceRequests";
import ServicesList from "./components/client-module/ServicesList";

function App() {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    return saved ? JSON.parse(saved) : [
      {
        name: "Abi",
        emailId: "abiahammed@gmail.com",
        password: "12345",
        role: "admin",
        status: "Active",
      },
    ];
  });

  const [currentUser, setCurrentUser] = useState(
    () => JSON.parse(localStorage.getItem("currentUser")) || null
  );

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("currentUser");
    }
  }, [currentUser]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          currentUser ? (
            <PrivateLayout
              currentUser={currentUser}
              handleLogout={() => setCurrentUser(null)}
            />
          ) : (
            <PublicLayout />
          )
        }
      >
        <Route index element={<Home />} />
        <Route path="register" element={<Register setUsers={setUsers} />} />
        <Route path="login" element={<Login users={users} setCurrentUser={setCurrentUser} />} />

        {/* Client routes */}
        <Route path="client-dashboard" element={<ProtectedRoute user={currentUser} role="client"><ClientDashboard currentUser={currentUser} /></ProtectedRoute>} />
        <Route path="client-service-requests" element={<ProtectedRoute user={currentUser} role="client"><ClientServiceRequests /></ProtectedRoute>} />
        <Route path="services-list" element={<ProtectedRoute user={currentUser} role="client"><ServicesList /></ProtectedRoute>} />

        {/* Vendor routes */}
        <Route path="vendor-dashboard" element={<ProtectedRoute user={currentUser} role="vendor"><VendorDashboard /></ProtectedRoute>} />
        <Route path="vendor-request-management" element={<ProtectedRoute user={currentUser} role="vendor"><VendorRequestManagement /></ProtectedRoute>} />
        <Route path="vendor-services" element={<ProtectedRoute user={currentUser} role="vendor"><VendorServices /></ProtectedRoute>} />

        {/* Admin routes */}
        <Route path="admin-dashboard" element={<ProtectedRoute user={currentUser} role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="manage-users" element={<ProtectedRoute user={currentUser} role="admin"><ManageUsers /></ProtectedRoute>} />
        <Route path="admin-services" element={<ProtectedRoute user={currentUser} role="admin"><AdminServices /></ProtectedRoute>} />
        <Route path="admin-request-management" element={<ProtectedRoute user={currentUser} role="admin"><AdminRequestManagement /></ProtectedRoute>} />



      </Route>
    </Routes>
  );
}

export default App;
