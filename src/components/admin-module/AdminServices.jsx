import { useSelector, useDispatch } from "react-redux";
import { updateServiceStatus , removeService } from "../../redux/serviceSlice";

export default function AdminServices() {
  const dispatch = useDispatch();
  const services = useSelector((state) => state.services) || [];

  const handleStatusChange = (id, status) => {
    dispatch(updateServiceStatus({ id, status }));
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Services</h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-purple-100 text-left">
            <th className="p-2">Sl No</th>
            <th className="p-2">Service Name</th>
            <th className="p-2">Description</th>
            <th className="p-2">Vendor</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.length > 0 ? (
            services.map((service, index) => (
              <tr key={service.id} className="border-b">
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{service.name}</td>
                <td className="p-2">{service.description}</td>
                <td className="p-2">{service.vendor}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded ${
                      service.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : service.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {service.status}
                  </span>
                </td>
                <td className="p-2 flex space-x-2">
                  {service.status === "pending" && (
                    <>
                      <button
                        className="bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded text-sm"
                        onClick={() => handleStatusChange(service.id, "approved")}
                      >
                        Approve
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-sm"
                        onClick={() => handleStatusChange(service.id, "rejected")}
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center p-4 text-gray-500">
                No services found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
