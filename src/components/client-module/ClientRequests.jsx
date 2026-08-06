import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { updateRequestStatus } from "../../redux/serviceSlice";
import StatusBadge from "../../pages/StatusBadge";
import ChatSidebar from "../../pages/ChatSidebar";

export default function ClientRequests() {
  const dispatch = useDispatch();
  const currentClient = useSelector((state) => state.auth.currentUser);
  const services = useSelector((state) => state.services) || [];
  const [activeChat, setActiveChat] = useState(null);

  if (!currentClient) {
    return <p className="text-center p-4 text-gray-500">Please log in as a client to view requests.</p>;
  }

  const clientRequests = services.flatMap(s =>
    s.requests?.filter(r => r.clientId === currentClient.id)
      .map(r => ({
        ...r,
        serviceName: s.name,
        serviceId: s.id,
        vendorId: s.vendorId,
        clientId: r.clientId
      })) || []
  );

  const activeRequest = clientRequests.find(r => r.id === activeChat);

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
                <td className="p-2">{req.vendorId}</td>
                <td className="p-2">{req.details.notes}</td>
                <td className="p-2">{req.details.date}</td>
                <td className="p-2">{req.details.time}</td>
                <td className="p-2">
                  <StatusBadge status={req.status} />
                </td>
                <td className="p-2 flex space-x-2">
                  {req.status === "completed" && (
                    <button
                      className="bg-gray-600 text-white px-2 py-1 rounded text-sm"
                      onClick={() =>
                        dispatch(updateRequestStatus({
                          serviceId: req.serviceId,
                          requestId: req.id,   // ✅ use requestId
                          status: "closed"
                        }))
                      }
                    >
                      Close Request
                    </button>
                  )}
                  <button
                    className="bg-gray-200 px-2 py-1 rounded text-sm"
                    onClick={() => setActiveChat(req.id)}
                  >
                    💬 Chat
                  </button>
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

      <ChatSidebar
        activeRequest={activeRequest}
        onClose={() => setActiveChat(null)}
        currentUser={{ role: "client", id: currentClient.id }}
      />
    </div>
  );
}
