import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateRequestStatus, deleteRequest } from "../../redux/requestsSlice";

function AdminRequestManagement() {
  const requests = useSelector((state) => state.requests) || []; // ✅ fallback
  const dispatch = useDispatch();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Client Requests (Admin View)</h1>

      {requests.length === 0 ? (
        <p className="text-gray-600">No requests found.</p>
      ) : (
        <table className="w-full border-collapse bg-white shadow rounded">
          <thead>
            <tr className="bg-amber-500 text-white">
              <th className="p-2 text-left">Request ID</th>
              <th className="p-2 text-left">Service ID</th>
              <th className="p-2 text-left">Client Name</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id} className="border-b hover:bg-gray-100">
                <td className="p-2">{req.id}</td>
                <td className="p-2">{req.serviceId}</td>
                <td className="p-2">{req.clientName}</td>
                <td className="p-2">{req.status}</td>
                <td className="p-2">
                  <button
                    onClick={() => dispatch(updateRequestStatus({ id: req.id, status: "Approved" }))}
                    className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => dispatch(updateRequestStatus({ id: req.id, status: "Rejected" }))}
                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => dispatch(deleteRequest(req.id))}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminRequestManagement;
