import { useState } from "react";
import { useDispatch } from "react-redux";
import { sendMessage } from "../redux/serviceSlice";

export default function MessageThread({
  serviceId,
  requestId,
  messages = [],
  currentUser,
  clientId,
  vendorId
}) {
  const dispatch = useDispatch();
  const [newMessage, setNewMessage] = useState("");

  // 🔒 Access control
  if (
    currentUser.role !== "admin" &&
    !(
      (currentUser.role === "client" && currentUser.id === clientId) ||
      (currentUser.role === "vendor" && currentUser.id === vendorId)
    )
  ) {
    return <p className="text-red-500">Access denied: you are not part of this request.</p>;
  }

  const handleSend = () => {
    if (!newMessage.trim()) return;
    dispatch(
      sendMessage({
        serviceId,
        requestId,
        sender: currentUser.role,
        senderId: currentUser.id,
        text: newMessage,
        timestamp: new Date().toISOString()
      })
    );
    setNewMessage("");
  };

  return (
    <div className="border rounded p-3 bg-gray-50">
      <div className="space-y-2 max-h-48 overflow-y-auto mb-3">
        {messages?.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.senderId === currentUser.id ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`px-3 py-2 rounded-lg text-sm max-w-xs ${
                msg.sender === "client"
                  ? "bg-blue-100 text-blue-800"
                  : msg.sender === "vendor"
                  ? "bg-green-100 text-green-800"
                  : "bg-gray-200 text-gray-800"
              }`}
            >
              <p>{msg.text}</p>
              <span className="block text-xs text-gray-500 mt-1">
                {new Date(msg.timestamp).toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {currentUser.role !== "admin" && (
        <div className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 border rounded p-2 text-sm"
          />
          <button
            onClick={handleSend}
            className="bg-purple-600 text-white px-3 py-1 rounded text-sm"
          >
            Send
          </button>
        </div>
      )}
    </div>
  );
}
