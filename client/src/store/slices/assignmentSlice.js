import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { assignmentApi } from "../../api/assignmentApi.js";

// FETCHING ALL ASSIGNMENTS FOR THE COURSE PAGE
export const fetchAssignments = createAsyncThunk(
  "assignments/fetchByCourse",
  async (courseId, { rejectWithValue }) => {
    try {
      return await assignmentApi.listByCourse(courseId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// FETCHING ONE ASSIGNMENT FOR THE ASSIGNMENT DETAILS VIEW
export const fetchAssignmentById = createAsyncThunk(
  "assignments/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      return await assignmentApi.getById(id);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ADDING AN ASSIGNMENT FROM THE COURSE MANAGEMENT FORM
export const createAssignment = createAsyncThunk(
  "assignments/create",
  async ({ courseId, data }, { rejectWithValue }) => {
    try {
      return await assignmentApi.create(courseId, data);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// KEEPING ASSIGNMENT DATA READY FOR COURSE AND ASSIGNMENT COMPONENTS
const assignmentSlice = createSlice({
  name: "assignments",
  initialState: {
    items: [],
    currentAssignment: null,
    loading: false,
    error: null,
    actionSuccess: null
  },
  reducers: {
    clearAssignmentActionState: (state) => {
      state.error = null;
      state.actionSuccess = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAssignments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAssignments.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchAssignments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAssignmentById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAssignmentById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentAssignment = action.payload;
      })
      .addCase(fetchAssignmentById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createAssignment.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.actionSuccess = null;
      })
      .addCase(createAssignment.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
        state.actionSuccess = "Assignment created successfully";
      })
      .addCase(createAssignment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearAssignmentActionState } = assignmentSlice.actions;
export default assignmentSlice.reducer;
