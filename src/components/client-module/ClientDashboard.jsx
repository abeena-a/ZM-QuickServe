import React from 'react'

function ClientDashboard() {
  return (
    <div className="bg-white shadow rounded p-6">
      <h1 className="text-2xl font-bold text-blue-700 mb-4">Client Dashboard</h1>
      <p className="text-gray-700">
        Welcome to your client dashboard. Here you can view your orders, manage your profile, and track service requests.
      </p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-100 p-4 rounded">
          <h2 className="font-semibold">Recent Orders</h2>
          <p className="text-sm text-gray-600">No orders yet.</p>
        </div>
        <div className="bg-blue-100 p-4 rounded">
          <h2 className="font-semibold">Profile Status</h2>
          <p className="text-sm text-gray-600">Complete your profile to get started.</p>
        </div>
        <div className="bg-blue-100 p-4 rounded">
          <h2 className="font-semibold">Notifications</h2>
          <p className="text-sm text-gray-600">You have no new alerts.</p>
        </div>
      </div>
    </div>
  );
  
}

export default ClientDashboard
