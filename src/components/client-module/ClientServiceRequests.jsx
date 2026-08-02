import React from "react";
import { useSelector } from "react-redux";

function ClientServiceRequests() {
  const requests = useSelector((state) => state.requests) || [];
  const services = useSelector((state) => state.services) || [];

  // Replace with logged-in client name (from auth/session)
  const clientName = "Abeena";

  // Filter requests belonging to this client
  const clientRequests = requests.filter((r) => r.clientName === clientName);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Service Requests</h1>

      {clientRequests.length === 0 ? (
        <p className="text-gray-600">You haven’t requested any services yet.</p>
      ) : (
        <table className="w-full border-collapse bg-white shadow rounded">
          <thead>
            <tr className="bg-amber-500 text-white">
              <th className="p-2 text-left">Sl. No</th>
              <th className="p-2 text-left">Service Name</th>
              <th className="p-2 text-left">Vendor</th>
              <th className="p-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {clientRequests.map((req, index) => {
              const service = services.find((s) => s.id === req.serviceId);
              return (
                <tr key={req.id} className="border-b hover:bg-gray-100">
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2">{service?.name || "Unknown Service"}</td>
                  <td className="p-2">
                    {service?.vendorName || service?.createdBy || "Unknown"}
                  </td>
                  <td className="p-2">
                    <span
                      className={`px-2 py-1 rounded text-white ${
                        req.status === "Approved"
                          ? "bg-green-500"
                          : req.status === "Rejected"
                          ? "bg-red-500"
                          : req.status === "Completed"
                          ? "bg-blue-500"
                          : "bg-gray-500"
                      }`}
                    >
                      {req.status}
                    </span>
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

export default ClientServiceRequests;
