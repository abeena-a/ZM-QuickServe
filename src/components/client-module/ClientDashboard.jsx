import { useSelector } from "react-redux";

export default function ClientDashboard() {
  const currentUser = useSelector((state) => state.auth.currentUser);
  const services = useSelector((state) => state.services) || [];

  // filter requests belonging to this client
  const clientRequests = services.flatMap(s =>
    s.requests?.filter(r => r.clientId === currentUser.id) || []
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-purple-100 p-4 rounded">
          <h3 className="font-semibold">Vendor Services</h3>
          <p>{services.length} available</p>
        </div>
        <div className="bg-purple-100 p-4 rounded">
          <h3 className="font-semibold">My Requests</h3>
          <p>{clientRequests.length} submitted</p>
        </div>
        <div className="bg-purple-100 p-4 rounded">
          <h3 className="font-semibold">Follow‑ups</h3>
          <p>{clientRequests.filter(r => r.status === "processing").length} pending</p>
        </div>
      </div>

      {/* Detailed table */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-purple-200 text-left">
            <th className="p-2">Service</th>
            <th className="p-2">Notes</th>
            <th className="p-2">Date</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {clientRequests.map((req, idx) => (
            <tr key={idx} className="border-b">
              <td className="p-2">{req.details.notes}</td>
              <td className="p-2">{req.details.date}</td>
              <td className="p-2">{req.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
