import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { updateRequestStatus } from "../../redux/serviceSlice";
import StatusBadge from "../../pages/StatusBadge";
import ChatSidebar from "../../pages/ChatSidebar";

export default function VendorRequests() {
  const dispatch = useDispatch();
  const services = useSelector((state) => state.services) || [];
  const currentVendor = useSelector((state) => state.auth.currentUser);
  const [activeChat, setActiveChat] = useState(null);

  if (!currentVendor) {
    return <p className="text-center p-4 text-gray-500">Please log in as a vendor to view requests.</p>;
  }

  const vendorRequests = services
    .filter(s => s.vendorId === currentVendor.id)
    .flatMap(s =>
      s.requests?.map(r => ({
        ...r,
        serviceName: s.name,
        serviceId: s.id,
        vendorId: s.vendorId,
        clientId: r.clientId
      })) || []
    );

  const activeRequest = vendorRequests.find(r => r.id === activeChat);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Client Requests</h2>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-purple-100 text-left">
            <th className="p-2">Client ID</th>
            <th className="p-2">Service</th>
            <th className="p-2">Notes</th>
            <th className="p-2">Date</th>
            <th className="p-2">Time</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {vendorRequests.length > 0 ? (
            vendorRequests.map((req, idx) => (
              <tr key={idx} className="border-b">
                <td className="p-2">{req.clientId}</td>
                <td className="p-2">{req.serviceName}</td>
                <td className="p-2">{req.details.notes}</td>
                <td className="p-2">{req.details.date}</td>
                <td className="p-2">{req.details.time}</td>
                <td className="p-2">
                  <StatusBadge status={req.status} />
                </td>
                <td className="p-2 flex space-x-2">
                  {req.status === "waiting for acknowledge" && (
                    <>
                      <button
                        className="bg-green-600 text-white px-2 py-1 rounded text-sm"
                        onClick={() =>
                          dispatch(updateRequestStatus({
                            serviceId: req.serviceId,
                            requestId: req.id,   // ✅ use requestId
                            status: "processing"
                          }))
                        }
                      >
                        Approve
                      </button>
                      <button
                        className="bg-red-600 text-white px-2 py-1 rounded text-sm"
                        onClick={() =>
                          dispatch(updateRequestStatus({
                            serviceId: req.serviceId,
                            requestId: req.id,   // ✅ use requestId
                            status: "rejected"
                          }))
                        }
                      >
                        Reject
                      </button>
                      <button
                        className="bg-gray-200 px-2 py-1 rounded text-sm"
                        onClick={() => setActiveChat(req.id)}
                      >
                        💬 Chat
                      </button>
                    </>
                  )}
                  {req.status === "processing" && (
                    <button
                      className="bg-purple-600 text-white px-2 py-1 rounded text-sm"
                      onClick={() =>
                        dispatch(updateRequestStatus({
                          serviceId: req.serviceId,
                          requestId: req.id,   // ✅ use requestId
                          status: "completed"
                        }))
                      }
                    >
                      Mark Completed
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

      <ChatSidebar
        activeRequest={activeRequest}
        onClose={() => setActiveChat(null)}
        currentUser={{ role: "vendor", id: currentVendor.id }}
      />
    </div>
  );
}
