import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { submissionApi } from "../../api/submissionApi.js";

// SENDING AN ASSIGNMENT FROM THE SUBMISSION FORM
export const submitAssignment = createAsyncThunk(
  "submissions/submit",
  async ({ assignmentId, data }, { rejectWithValue }) => {
    try {
      return await submissionApi.create(assignmentId, data);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// FETCHING SUBMISSIONS FOR THE ASSIGNMENT REVIEW PAGE
export const fetchSubmissionsByAssignment = createAsyncThunk(
  "submissions/fetchByAssignment",
  async (assignmentId, { rejectWithValue }) => {
    try {
      return await submissionApi.listByAssignment(assignmentId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// GIVING A SUBMISSION A GRADE FROM THE GRADING VIEW
export const gradeSubmission = createAsyncThunk(
  "submissions/grade",
  async ({ id, score }, { rejectWithValue }) => {
    try {
      return await submissionApi.grade(
        id,
        score !== undefined ? { score } : {},
      );
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// KEEPING SUBMISSION DATA READY FOR SUBMISSION COMPONENTS
const submissionSlice = createSlice({
  name: "submissions",
  initialState: {
    items: [],
    currentSubmission: null,
    loading: false,
    error: null,
    submitSuccess: false,
    gradeSuccess: false
  },
  reducers: {
    clearSubmissionState: (state) => {
      state.error = null;
      state.submitSuccess = false;
      state.gradeSuccess = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitAssignment.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.submitSuccess = false;
      })
      .addCase(submitAssignment.fulfilled, (state, action) => {
        state.loading = false;
        state.currentSubmission = action.payload;
        state.submitSuccess = true;
      })
      .addCase(submitAssignment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchSubmissionsByAssignment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSubmissionsByAssignment.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchSubmissionsByAssignment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(gradeSubmission.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.gradeSuccess = false;
      })
      .addCase(gradeSubmission.fulfilled, (state, action) => {
        state.loading = false;
        state.gradeSuccess = true;
        const index = state.items.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(gradeSubmission.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearSubmissionState } = submissionSlice.actions;
export default submissionSlice.reducer;
