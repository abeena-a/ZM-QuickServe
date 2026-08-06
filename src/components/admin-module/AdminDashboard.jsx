import { useSelector } from "react-redux";

export default function AdminDashboard() {
  const services = useSelector((state) => state.services) || [];
  const allRequests = services.flatMap(s => s.requests || []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-purple-100 p-4 rounded">
          <h3 className="font-semibold">Total Services</h3>
          <p>{services.length}</p>
        </div>
        <div className="bg-purple-100 p-4 rounded">
          <h3 className="font-semibold">Total Requests</h3>
          <p>{allRequests.length}</p>
        </div>
        <div className="bg-purple-100 p-4 rounded">
          <h3 className="font-semibold">Follow‑ups</h3>
          <p>{allRequests.filter(r => r.status === "processing").length} in progress</p>
        </div>
      </div>

      {/* Detailed table */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-purple-200 text-left">
            <th className="p-2">Service</th>
            <th className="p-2">Vendor</th>
            <th className="p-2">Client</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {allRequests.map((req, idx) => (
            <tr key={idx} className="border-b">
              <td className="p-2">{req.serviceId}</td>
              <td className="p-2">{req.vendorId}</td>
              <td className="p-2">{req.clientId}</td>
              <td className="p-2">{req.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
