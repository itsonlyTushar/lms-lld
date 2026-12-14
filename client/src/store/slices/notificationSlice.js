import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { notificationApi } from "../../api/notificationApi.js";

// FETCHING NOTIFICATIONS FOR THE USER NOTIFICATIONS PANEL
export const fetchNotifications = createAsyncThunk(
  "notifications/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await notificationApi.listMine();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// KEEPING NOTIFICATIONS READY FOR THE NOTIFICATION COMPONENT
const notificationSlice = createSlice({
  name: "notifications",
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {
    markAllAsRead: (state) => {
      state.items.forEach((item) => {
        item.read = true;
      });
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { markAllAsRead } = notificationSlice.actions;
export default notificationSlice.reducer;
