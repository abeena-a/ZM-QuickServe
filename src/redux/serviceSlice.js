import { createSlice } from "@reduxjs/toolkit";

const serviceSlice = createSlice({
  name: "services",
  initialState: [],
  reducers: {
    addService: (state, action) => {
      state.push(action.payload);
    },
    updateServiceStatus: (state, action) => {
      const { id, status } = action.payload;
      const service = state.find(s => s.id === id);
      if (service) {
        service.status = status;
      }
    },
    requestService: (state, action) => {
  const { id, clientId, details } = action.payload;
  const service = state.find(s => s.id === id);
  if (service) {
    if (!service.requests) service.requests = [];
    service.requests.push({
      clientId,
      details,
      status: "waiting for acknowledge"
    });
  }
},
 updateRequestStatus: (state, action) => {
  const { serviceId, clientId, status } = action.payload;
  const service = state.find(s => s.id === serviceId);
  if (service && service.requests) {
    const req = service.requests.find(r => r.clientId === clientId);
    if (req) {
      // Vendor rejection case
      if (status === "rejected") {
        req.status = "Rejected";            // for client & vendor
        req.adminStatus = "Rejected by vendor"; // for admin view
      } else {
        req.status = status;
      }
    }
  }
}
,
    removeService: (state, action) => {
      return state.filter(service => service.id !== action.payload.id);
    }
  }
});

export const {
  addService,
  updateServiceStatus,
  requestService,
  updateRequestStatus,
  removeService
} = serviceSlice.actions;
export default serviceSlice.reducer;
