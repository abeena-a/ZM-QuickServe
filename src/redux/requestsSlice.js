import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  { id: 1, serviceId: 101, clientName: "Abeena", status: "Pending" },
];


const requestsSlice = createSlice({
  name: "requests",
  initialState,
  reducers: {
    addRequest: (state, action) => {
      state.push(action.payload);
    },
    updateRequestStatus: (state, action) => {
      const { id, status } = action.payload;
      const request = state.find((r) => r.id === id);
      if (request) {
        request.status = status;
      }
    },
    deleteRequest: (state, action) => {
      return state.filter((r) => r.id !== action.payload);
    },
  },
});

export const { addRequest, updateRequestStatus, deleteRequest } = requestsSlice.actions;
export default requestsSlice.reducer;
