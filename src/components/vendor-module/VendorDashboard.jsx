import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "../../redux/currentUserSlice";

function VendorDashboard() {
  const dispatch = useDispatch();
  const services = useSelector((state) => state.services) || [];
  const requests = useSelector((state) => state.requests) || [];
  const currentUser = useSelector((state) => state.currentUser);

 
  const vendorName = currentUser?.name || "Unknown Vendor";

  const vendorServices = services.filter((s) => s.vendorName === vendorName);
  const vendorRequests = requests.filter((r) =>
    vendorServices.some((s) => s.id === r.serviceId)
  );

  return (
    <div className="p-2 mt-5 ">
      <h1 className="text-2xl font-bold mb-6">
        Dashboard
      </h1>

    
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-100 p-4 rounded shadow">
          <h2 className="text-lg font-semibold">My Services</h2>
          <p className="text-2xl">{vendorServices.length}</p>
        </div>
        <div className="bg-yellow-100 p-4 rounded shadow">
          <h2 className="text-lg font-semibold">Pending Requests</h2>
          <p className="text-2xl">
            {vendorRequests.filter((r) => r.status === "Pending").length}
          </p>
        </div>
        <div className="bg-green-100 p-4 rounded shadow">
          <h2 className="text-lg font-semibold">Completed Requests</h2>
          <p className="text-2xl">
            {vendorRequests.filter((r) => r.status === "Completed").length}
          </p>
        </div>
      </div>

      {/* Services Table */}
      <h2 className="text-xl font-bold mb-2">My Services</h2>
      <table className="w-full border-collapse bg-white shadow rounded mb-6">
        <thead>
          <tr className="bg-amber-500 text-white">
            <th className="p-2 text-left">Sl. No</th>
            <th className="p-2 text-left">Service Name</th>
            <th className="p-2 text-left">Price</th>
          </tr>
        </thead>
        <tbody>
          {vendorServices.map((s, i) => (
            <tr key={s.id} className="border-b hover:bg-gray-100">
              <td className="p-2">{i + 1}</td>
              <td className="p-2">{s.name}</td>
              <td className="p-2">${s.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Requests Table */}
      <h2 className="text-xl font-bold mb-2">Client Requests</h2>
      <table className="w-full border-collapse bg-white shadow rounded">
        <thead>
          <tr className="bg-amber-500 text-white">
            <th className="p-2 text-left">Request ID</th>
            <th className="p-2 text-left">Service</th>
            <th className="p-2 text-left">Client</th>
            <th className="p-2 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {vendorRequests.map((r) => (
            <tr key={r.id} className="border-b hover:bg-gray-100">
              <td className="p-2">{r.id}</td>
              <td className="p-2">
                {services.find((s) => s.id === r.serviceId)?.name}
              </td>
              <td className="p-2">{r.clientName}</td>
              <td className="p-2">{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default VendorDashboard;
