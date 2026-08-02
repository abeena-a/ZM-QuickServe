import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  id: null,
  name: null,
  role: null, // "client", "vendor", "admin"
};

const currentUserSlice = createSlice({
  name: "currentUser",
  initialState,
  reducers: {
    login: (state, action) => {
      const { id, name, role } = action.payload;
      state.id = id;
      state.name = name;
      state.role = role;
    },
    logout: (state) => {
      state.id = null;
      state.name = null;
      state.role = null;
    },
  },
});

export const { login, logout } = currentUserSlice.actions;
export default currentUserSlice.reducer;
