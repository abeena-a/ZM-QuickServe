import React from "react";

function ClientDashboard({ currentUser }) {
  return (
    <div className="flex flex-col gap-6">
      {/* Welcome message */}
      <h1 className="text-3xl font-bold text-amber-700">
        Welcome back, {currentUser?.name}!
      </h1>
      <p className="text-gray-600">
        Here’s a quick overview of your services and requests.
      </p>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-lg font-semibold">Active Services</h2>
          <p className="text-2xl font-bold text-amber-700">3</p>
        </div>
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-lg font-semibold">Pending Requests</h2>
          <p className="text-2xl font-bold text-amber-700">2</p>
        </div>
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-lg font-semibold">Completed Requets</h2>
          <p className="text-2xl font-bold text-amber-700">5</p>
        </div>
      </div>

      {/* Quick actions */}
      <div className="flex gap-4 mt-6">
        <button className="bg-amber-500 text-white px-4 py-2 rounded">
          Request New Service
        </button>
        <button className="bg-gray-800 text-white px-4 py-2 rounded">
          View All Services
        </button>
      </div>
    </div>
  );
}

export default ClientDashboard;
