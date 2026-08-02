import React from "react";

function AdminDashboard({ currentUser }) {
  // Example data — later you can fetch from API/state
  const stats = [
    { label: "Total Users", value: 120 },
    { label: "Active Vendors", value: 35 },
    { label: "Pending Requests", value: 8 },
    { label: "Reports Generated", value: 15 },
  ];

  return (
    <div className="p-6">
      {/* Welcome message */}
      <h1 className="text-3xl font-bold text-amber-700 mb-4">
        Welcome, {currentUser?.name} (Admin)
      </h1>
      <p className="text-gray-600 mb-6">
        Here’s an overview of system activity and management tools.
      </p>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white shadow rounded p-4 text-center">
            <h2 className="text-lg font-semibold">{stat.label}</h2>
            <p className="text-2xl font-bold text-amber-700">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex gap-4">
        <button className="bg-amber-500 text-white px-4 py-2 rounded">
          Manage Users
        </button>
        <button className="bg-gray-800 text-white px-4 py-2 rounded">
          View Reports
        </button>
        <button className="bg-red-600 text-white px-4 py-2 rounded">
          System Settings
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;
