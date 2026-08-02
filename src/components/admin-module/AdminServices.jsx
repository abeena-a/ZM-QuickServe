import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteService, editService } from "../../redux/servicesSlice";

function AdminServices() {
  const services = useSelector((state) => state.services);
  const dispatch = useDispatch();

  const handleEdit = (id) => {
    // Example: open modal or inline form
    dispatch(editService({ id, name: "Updated Service", price: 999 }));
  };

  const handleDelete = (id) => {
    dispatch(deleteService(id));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Services (Admin View)</h1>

      <table className="w-full border-collapse bg-white shadow rounded">
        <thead>
          <tr className="bg-amber-500 text-white">
            <th className="p-2 text-left">Service Name</th>
            <th className="p-2 text-left">Price</th>
            <th className="p-2 text-left">Created By</th>
            <th className="p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr key={service.id} className="border-b hover:bg-gray-100">
              <td className="p-2">{service.name}</td>
              <td className="p-2">${service.price}</td>
              <td className="p-2">{service.createdBy}</td>
              <td className="p-2">
                <button
                  onClick={() => handleEdit(service.id)}
                  className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(service.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminServices;
