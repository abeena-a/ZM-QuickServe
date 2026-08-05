import { configureStore } from "@reduxjs/toolkit";
import registerReducer from "./registerSlice";
import authReducer from "./authSlice";
import serviceReducer from "./serviceSlice";

export const store = configureStore({
  reducer: {
    register: registerReducer,
    auth : authReducer, 
    services: serviceReducer,
  },
});
