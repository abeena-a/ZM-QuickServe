import { useSelector, useDispatch } from "react-redux";
import { updateRequestStatus } from "../../redux/serviceSlice";

export default function ClientRequests() {
    const dispatch = useDispatch();
    const currentClient = useSelector((state) => state.auth.currentUser);
const services = useSelector((state) => state.services) || [];

const clientRequests = services.flatMap(s =>
  s.requests?.filter(r => r.clientId === currentClient.id)
    .map(r => ({
      ...r,
      serviceName: s.name,
      vendor: s.vendor,
      serviceId: s.id
    })) || []
);


    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">My Service Requests</h2>
            <table className="w-full border-collapse">
  <thead>
    <tr className="bg-purple-100 text-left">
      <th className="p-2">Service</th>
      <th className="p-2">Vendor</th>
      <th className="p-2">Notes</th>
      <th className="p-2">Date</th>
      <th className="p-2">Time</th>
      <th className="p-2">Status</th>
      <th className="p-2">Actions</th>
    </tr>
  </thead>
  <tbody>
    {clientRequests.length > 0 ? (
      clientRequests.map((req, idx) => (
        <tr key={idx} className="border-b">
          <td className="p-2">{req.serviceName}</td>
          <td className="p-2">{req.vendor}</td>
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
          <td className="p-2">
            {req.status === "completed" && (
              <button
                className="bg-gray-600 text-white px-2 py-1 rounded text-sm"
                onClick={() =>
                  dispatch(updateRequestStatus({
                    serviceId: req.serviceId,
                    clientId: currentClient.id,
                    status: "closed"
                  }))
                }
              >
                Close Request
              </button>
            )}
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
