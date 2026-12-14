import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice.js";
import courseReducer from "./slices/courseSlice.js";
import assignmentReducer from "./slices/assignmentSlice.js";
import submissionReducer from "./slices/submissionSlice.js";
import notificationReducer from "./slices/notificationSlice.js";

// STORES SINGLE SOURCE WRAPPER 
export const store = configureStore({
  reducer: {
    auth: authReducer,
    courses: courseReducer,
    assignments: assignmentReducer,
    submissions: submissionReducer,
    notifications: notificationReducer
  }
});
