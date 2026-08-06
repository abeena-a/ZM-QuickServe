import { useSelector } from "react-redux";

export default function VendorDashboard() {
  const currentUser = useSelector((state) => state.auth.currentUser);
  const services = useSelector((state) => state.services) || [];

  const vendorServices = services.filter(s => s.vendorId === currentUser.id);
  const vendorRequests = vendorServices.flatMap(s => s.requests || []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Vendor Dashboard</h1>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-green-100 p-4 rounded">
          <h3 className="font-semibold">My Services</h3>
          <p>{vendorServices.length} listed</p>
        </div>
        <div className="bg-green-100 p-4 rounded">
          <h3 className="font-semibold">Client Requests</h3>
          <p>{vendorRequests.length} received</p>
        </div>
        <div className="bg-green-100 p-4 rounded">
          <h3 className="font-semibold">Follow‑ups</h3>
          <p>{vendorRequests.filter(r => r.status === "processing").length} in progress</p>
        </div>
      </div>

      {/* Detailed table */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-green-200 text-left">
            <th className="p-2">Client</th>
            <th className="p-2">Notes</th>
            <th className="p-2">Date</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {vendorRequests.map((req, idx) => (
            <tr key={idx} className="border-b">
              <td className="p-2">{req.clientId}</td>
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
