import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  { id: 1, name: "Abeena", role: "client" },
  { id: 2, name: "Vendor One", role: "vendor" },
  { id: 3, name: "Admin One", role: "admin" },
];

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.push(action.payload);
    },
    editUser: (state, action) => {
      const { id, name, role } = action.payload;
      const user = state.find((u) => u.id === id);
      if (user) {
        user.name = name;
        user.role = role;
      }
    },
    deleteUser: (state, action) => {
      return state.filter((u) => u.id !== action.payload);
    },
  },
});

export const { addUser, editUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
