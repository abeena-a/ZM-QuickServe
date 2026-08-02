import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateRequestStatus, deleteRequest } from "../../redux/requestsSlice";

function VendorRequestManagement() {
  const services = useSelector((state) => state.services) || [];
  const requests = useSelector((state) => state.requests) || [];
  const dispatch = useDispatch();

  // Replace with logged-in vendor identity (from auth/session)
  const vendorName = "Vendor One";

  // Only services created by this vendor
  const vendorServices = services.filter((s) => s.vendorName === vendorName);

  // Only requests tied to those services
  const vendorRequests = requests.filter((r) =>
    vendorServices.some((s) => s.id === r.serviceId)
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Manage Client Requests</h1>

      {vendorRequests.length === 0 ? (
        <p className="text-gray-600">No requests for your services yet.</p>
      ) : (
        <table className="w-full border-collapse bg-white shadow rounded">
          <thead>
            <tr className="bg-amber-500 text-white">
              <th className="p-2 text-left">Request ID</th>
              <th className="p-2 text-left">Service</th>
              <th className="p-2 text-left">Client</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vendorRequests.map((req) => {
              const service = vendorServices.find((s) => s.id === req.serviceId);
              return (
                <tr key={req.id} className="border-b hover:bg-gray-100">
                  <td className="p-2">{req.id}</td>
                  <td className="p-2">{service?.name || "Unknown Service"}</td>
                  <td className="p-2">{req.clientName}</td>
                  <td className="p-2">{req.status}</td>
                  <td className="p-2">
                    <button
                      onClick={() =>
                        dispatch(updateRequestStatus({ id: req.id, status: "Approved" }))
                      }
                      className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() =>
                        dispatch(updateRequestStatus({ id: req.id, status: "Rejected" }))
                      }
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
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default VendorRequestManagement;
