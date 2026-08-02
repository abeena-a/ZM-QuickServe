import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addService, editService, deleteService } from "../../redux/servicesSlice";

function VendorServices() {
  const services = useSelector((state) => state.services) || [];
  const dispatch = useDispatch();

  // Replace with logged-in vendor name (from auth/session)
  const currentUser = useSelector((state) => state.currentUser);
const vendorName = currentUser?.name || "Unknown Vendor";

  // const vendorName = "Vendor One";

  // Filter services created by this vendor
  const vendorServices = services.filter(s => s.vendorName === vendorName);

  // Local state for adding new service
  const [newService, setNewService] = useState({ name: "", price: "" });

  const handleAdd = () => {
    if (!newService.name || !newService.price) return;
    dispatch(addService({
      id: Date.now(),
      name: newService.name,
      price: parseFloat(newService.price),
      vendorName
    }));
    setNewService({ name: "", price: "" });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Services</h1>

      {/* Add Service Form */}
      <div className="mb-6 flex space-x-4">
        <input
          type="text"
          placeholder="Service name"
          value={newService.name}
          onChange={(e) => setNewService({ ...newService, name: e.target.value })}
          className="border px-3 py-2 rounded"
        />
        <input
          type="number"
          placeholder="Price"
          value={newService.price}
          onChange={(e) => setNewService({ ...newService, price: e.target.value })}
          className="border px-3 py-2 rounded"
        />
        <button
          onClick={handleAdd}
          className="bg-amber-500 text-white px-4 py-2 rounded"
        >
          Add Service
        </button>
      </div>

      {/* Services Table */}
      <table className="w-full border-collapse bg-white shadow rounded">
        <thead>
          <tr className="bg-amber-500 text-white">
            <th className="p-2 text-left">Sl. No</th>
            <th className="p-2 text-left">Service Name</th>
            <th className="p-2 text-left">Price</th>
            <th className="p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {vendorServices.length === 0 ? (
            <tr>
              <td colSpan="4" className="p-4 text-center text-gray-600">
                No services created yet.
              </td>
            </tr>
          ) : (
            vendorServices.map((service, index) => (
              <tr key={service.id} className="border-b hover:bg-gray-100">
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{service.name}</td>
                <td className="p-2">${service.price}</td>
                <td className="p-2">
                  <button
                    onClick={() => dispatch(editService({ id: service.id, name: "Updated Service", price: service.price }))}
                    className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => dispatch(deleteService(service.id))}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default VendorServices;
