import { useSelector, useDispatch } from "react-redux";
import { requestService } from "../../redux/serviceSlice";
import { useState } from "react";

export default function ClientServices() {
    const dispatch = useDispatch();
    const services = useSelector((state) => state.services) || [];
    const currentClient = useSelector((state) => state.auth.currentUser);


    const approvedServices = services.filter(service => service.status === "approved");

    const [showRequestModal, setShowRequestModal] = useState(false);
    const [selectedService, setSelectedService] = useState(null);
    const [requestDetails, setRequestDetails] = useState({
        notes: "",
        date: "",
        time: ""
    });

    const handleOpenModal = (service) => {
        console.log("Opening modal for service:", service);
        setSelectedService(service);
        setShowRequestModal(true);
    };


    const handleSubmitRequest = () => {
        if (!selectedService) {
            alert("No service selected!");
            return;
        }
        if (!currentClient) {
            alert("No client logged in!");
            return;
        }

        dispatch(requestService({
            id: selectedService.id,
            clientId: currentClient.id,
            details: requestDetails
        }));

        setShowRequestModal(false);
        setRequestDetails({ notes: "", date: "", time: "" });
        setSelectedService(null);
        alert("Service request submitted!");
    };


    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Available Services</h2>

            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-purple-100 text-left">
                        <th className="p-2">Sl No</th>
                        <th className="p-2">Service Name</th>
                        <th className="p-2">Description</th>
                        <th className="p-2">Vendor</th>
                        <th className="p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {approvedServices.length > 0 ? (
                        approvedServices.map((service, index) => (
                            <tr key={service.id} className="border-b">
                                <td className="p-2">{index + 1}</td>
                                <td className="p-2">{service.name}</td>
                                <td className="p-2">{service.description}</td>
                                <td className="p-2">{service.vendor}</td>
                                <td className="p-2">
  {service.requests?.some(r => r.clientId === currentClient.id) ? (
    <button
      className="bg-gray-400 text-white px-3 py-1 rounded text-sm cursor-not-allowed"
      disabled
    >
      Waiting for acknowledgement
    </button>
  ) : (
    <button
      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
      onClick={() => handleOpenModal(service)}
    >
      Request
    </button>
  )}
</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center p-4 text-gray-500">
                                No approved services available.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* Request Modal */}
            {showRequestModal && selectedService && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold">
                                Request {selectedService.name}
                            </h3>
                            <button
                                className="text-gray-500 hover:text-gray-700"
                                onClick={() => setShowRequestModal(false)}
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-3">
                            <textarea
                                placeholder="Enter details / notes"
                                className="w-full border p-2 rounded"
                                value={requestDetails.notes}
                                onChange={(e) => setRequestDetails({ ...requestDetails, notes: e.target.value })}
                            />

                            <input
                                type="date"
                                className="w-full border p-2 rounded"
                                value={requestDetails.date}
                                onChange={(e) => setRequestDetails({ ...requestDetails, date: e.target.value })}
                            />

                            <input
                                type="time"
                                className="w-full border p-2 rounded"
                                value={requestDetails.time}
                                onChange={(e) => setRequestDetails({ ...requestDetails, time: e.target.value })}
                            />
                        </div>

                        <div className="flex justify-end space-x-2 mt-4">
                            <button
                                className="bg-gray-300 px-4 py-2 rounded"
                                onClick={() => setShowRequestModal(false)}
                            >
                                Cancel
                            </button>
                            <button
                                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
                                onClick={handleSubmitRequest}
                            >
                                Submit Request
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
