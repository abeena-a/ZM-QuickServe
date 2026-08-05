import React from 'react'

function VendorDashboard() {
  return (
    <div className="bg-white shadow rounded p-6">
      <h1 className="text-2xl font-bold text-green-700 mb-4">Vendor Dashboard</h1>
      <p className="text-gray-700">
        Welcome to your vendor dashboard. Here you can manage your products, track orders, and view analytics.
      </p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-100 p-4 rounded">
          <h2 className="font-semibold">Product Catalog</h2>
          <p className="text-sm text-gray-600">Add products to start selling.</p>
        </div>
        <div className="bg-green-100 p-4 rounded">
          <h2 className="font-semibold">Orders</h2>
          <p className="text-sm text-gray-600">No orders yet.</p>
        </div>
        <div className="bg-green-100 p-4 rounded">
          <h2 className="font-semibold">Analytics</h2>
          <p className="text-sm text-gray-600">Insights will appear here.</p>
        </div>
      </div>
    </div>
  )
}

export default VendorDashboard
