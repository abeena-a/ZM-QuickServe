import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addService, updateServiceStatus, removeService } from '../../redux/serviceSlice'




export default function VendorServices() {
  const dispatch = useDispatch();
  const services = useSelector((state) => state.services) || [];

  //pull role, id, name from auth slice
  const userRole = useSelector((state) => state.auth.currentUser?.role);
  const currentUserId = useSelector((state) => state.auth.currentUser?.id);
  const vendorName = useSelector((state) => state.auth.currentUser?.username || state.auth.currentUser?.email);




  const [showWarning, setShowWarning] = useState(false);
  const [warningMessage, setWarningMessage] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false); // ✅ toggle state

  const validate = () => {
    const newErrors = {};
    if (!formData.name || formData.name.length < 3) {
      newErrors.name = "Service name must be at least 3 characters.";
    }
    if (!formData.description || formData.description.length < 10) {
      newErrors.description = "Description must be at least 10 characters.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const newService = {
        id: Date.now().toString(),
        name: formData.name,
        description: formData.description,
        vendor: vendorName,
        vendorId: currentUserId,
        status: "pending",
      };
      dispatch(addService(newService));
      setFormData({ name: "", description: "" });
      setShowForm(false); // ✅ close form after submit
      alert("Service submitted for admin approval!");
    }
  };

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.vendor.toLowerCase().includes(searchTerm.toLowerCase());

    if (userRole === "vendor") return matchesSearch && service.vendorId === currentUserId;
    return false;
  });

  return (
    <div className="p-6">

      {/* Header with Add Service button */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">My Services</h2>
        {userRole === "vendor" && (
          <button
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
            onClick={() => setShowForm(true)}
          >
            Add Service
          </button>
        )}
      </div>
      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 flex justify-center items-center 
                  bg-white/30 backdrop-blur-sm">
          <div className="bg-white rounded shadow-lg p-6 w-full max-w-md">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Create New Service</h3>
              <button
                className="text-gray-500 hover:text-gray-700"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <input
                  type="text"
                  placeholder="Service Name"
                  className="border rounded w-full px-3 py-2"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
              </div>
              <div>
                <textarea
                  placeholder="Description"
                  className="border rounded w-full px-3 py-2"
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
                {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Warning Modal */}
      {showWarning && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Cannot Remove Service</h3>
            <p className="text-gray-700 mb-4">{warningMessage}</p>
            <button
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
              onClick={() => setShowWarning(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search services"
        className="border rounded px-3 py-2 w-full mb-4"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Service Table */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-purple-100 text-left">
            <th className="p-2">Sl No</th>
            <th className="p-2">Service Name</th>
            <th className="p-2">Description</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th> 
          </tr>
        </thead>
        <tbody>
          {filteredServices.length > 0 ? (
            filteredServices.map((service, index) => (
              <tr key={service.id} className="border-b">
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{service.name}</td>
                <td className="p-2">{service.description}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded ${service.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : service.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                  >
                    {service.status}
                  </span>
                </td>
                <td className="p-2">
                  <button
                    className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-sm"
                    onClick={() => {
                      if (!service.requests || service.requests.length === 0) {
                        dispatch(removeService({ id: service.id }));
                      } else {
                        setWarningMessage("You cannot remove this service because it has client requests.");
                        setShowWarning(true);
                      }
                    }}

                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center p-4 text-gray-500">
                No services found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
}
