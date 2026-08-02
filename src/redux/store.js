import { configureStore } from "@reduxjs/toolkit";
import servicesReducer from "./servicesSlice";
import requestsReducer from "./requestsSlice";
import usersReducer from "./usersSlice"
import currentUserReducer from "./currentUserSlice"; 

const store = configureStore({
  reducer: {
    services: servicesReducer,
    requests: requestsReducer,
    users: usersReducer,
    currentUser: currentUserReducer,
  },
});

export default store;  
