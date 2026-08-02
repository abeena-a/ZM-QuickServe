import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addRequest } from "../../redux/requestsSlice";

function ServicesList() {
  const services = useSelector((state) => state.services) || [];
  const requests = useSelector((state) => state.requests) || [];
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");
  const clientName = "Abeena"; // later replace with logged-in client

  // Defensive filter
  const filteredServices = services.filter((service) =>
    service?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRequest = (service) => {
    // Check if already requested
    const alreadyRequested = requests.some(
      (r) => r.serviceId === service.id && r.clientName === clientName
    );
    if (!alreadyRequested) {
      dispatch(
        addRequest({
          id: Date.now(),
          serviceId: service.id,
          clientName,
          status: "Pending",
        })
      );
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Available Services</h1>

      {/* Search Field */}
      <input
        type="text"
        placeholder="Search service..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border px-3 py-2 rounded w-full mb-4"
      />

      {/* Services Table */}
      <table className="w-full border-collapse bg-white shadow rounded">
        <thead>
          <tr className="bg-amber-500 text-white">
            <th className="p-2 text-left">Sl. No</th>
            <th className="p-2 text-left">Service Name</th>
            <th className="p-2 text-left">Vendor Name</th>
            <th className="p-2 text-left">Price</th>
            <th className="p-2 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredServices.length === 0 ? (
            <tr>
              <td colSpan="5" className="p-4 text-center text-gray-600">
                No services found.
              </td>
            </tr>
          ) : (
            filteredServices.map((service, index) => {
              const alreadyRequested = requests.some(
                (r) => r.serviceId === service.id && r.clientName === clientName
              );
              return (
                <tr key={service.id} className="border-b hover:bg-gray-100">
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2">{service?.name || "Unnamed"}</td>
                  <td className="p-2">{service?.vendorName || service?.createdBy || "Unknown"}</td>
                  <td className="p-2">${service?.price ?? "N/A"}</td>
                  <td className="p-2">
                    <button
                      className={`px-3 py-1 rounded ${
                        alreadyRequested
                          ? "bg-gray-400 text-white cursor-not-allowed"
                          : "bg-amber-500 text-white"
                      }`}
                      onClick={() => handleRequest(service)}
                      disabled={alreadyRequested}
                    >
                      {alreadyRequested ? "Requested" : "Request"}
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ServicesList;
