import { createSlice } from "@reduxjs/toolkit";
import { nanoid } from "nanoid"; // ✅ generate unique IDs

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
          id: nanoid(),                 // ✅ unique requestId
          clientId,
          vendorId: service.vendorId,   // ✅ tie request to vendor
          serviceId: service.id,
          details,
          status: "waiting for acknowledge",
          messages: []                  // ✅ initialize empty chat
        });
      }
    },

    updateRequestStatus: (state, action) => {
      const { serviceId, requestId, status } = action.payload;
      const service = state.find(s => s.id === serviceId);
      if (service && service.requests) {
        const req = service.requests.find(r => r.id === requestId);
        if (req) {
          if (status === "rejected") {
            req.status = "Rejected";
            req.adminStatus = "Rejected by vendor";
          } else {
            req.status = status;
          }
        }
      }
    },

    sendMessage: (state, action) => {
      const { serviceId, requestId, sender, senderId, text, timestamp } = action.payload;
      const service = state.find(s => s.id === serviceId);
      if (service) {
        const request = service.requests.find(r => r.id === requestId);
        if (request) {
          request.messages.push({ sender, senderId, text, timestamp });
        }
      }
    },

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
  sendMessage,
  removeService
} = serviceSlice.actions;

export default serviceSlice.reducer;
