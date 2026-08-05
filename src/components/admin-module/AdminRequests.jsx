import { useSelector } from "react-redux";
import { useState } from "react";

export default function AdminRequests() {
  const services = useSelector((state) => state.services) || [];
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Flatten all requests across all services
  const allRequests = services.flatMap(s =>
    s.requests?.map(r => ({
      ...r,
      serviceName: s.name,
      vendor: s.vendor,
      serviceId: s.id
    })) || []
  );

  // Apply filters
  const filteredRequests = allRequests.filter(r => {
  const matchesStatus =
    filterStatus === "all" ? true : (r.status || "").toLowerCase() === filterStatus;

  const matchesSearch =
    (r.clientId || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (r.vendor || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (r.serviceName || "").toLowerCase().includes(searchTerm.toLowerCase());

  return matchesStatus && matchesSearch;
});


  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Service Requests</h2>

      {/* Filters */}
      <div className="flex items-center space-x-4 mb-4">
        <div>
          <label className="mr-2 font-semibold">Filter by Status:</label>
          <select
            className="border p-2 rounded"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All</option>
            <option value="waiting for acknowledge">Waiting</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        <div>
          <input
            type="text"
            placeholder="Search by Client, Vendor, or Service"
            className="border p-2 rounded w-72"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Requests Table */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-purple-100 text-left">
            <th className="p-2">Client ID</th>
            <th className="p-2">Vendor</th>
            <th className="p-2">Service</th>
            <th className="p-2">Notes</th>
            <th className="p-2">Date</th>
            <th className="p-2">Time</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredRequests.length > 0 ? (
            filteredRequests.map((req, idx) => (
              <tr key={idx} className="border-b">
                <td className="p-2">{req.clientId}</td>
                <td className="p-2">{req.vendor}</td>
                <td className="p-2">{req.serviceName}</td>
                <td className="p-2">{req.details.notes}</td>
                <td className="p-2">{req.details.date}</td>
                <td className="p-2">{req.details.time}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded ${
                      req.status === "waiting for acknowledge"
                        ? "bg-yellow-100 text-yellow-700"
                        : req.status === "processing"
                        ? "bg-blue-100 text-blue-700"
                        : req.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : req.status === "closed"
                        ? "bg-gray-200 text-gray-700"
                        : ""
                    }`}
                  >
                    {req.status}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center p-4 text-gray-500">
                No requests found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
