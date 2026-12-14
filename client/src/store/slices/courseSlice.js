import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { courseApi } from "../../api/courseApi.js";

// FETCHING ALL COURSES FOR THE COURSE LIST PAGE
export const fetchCourses = createAsyncThunk("courses/fetchAll",
  async (_, { rejectWithValue }) => {
  try {
    return await courseApi.list();
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

// FETCHING ONE COURSE FOR THE COURSE DETAILS PAGE
export const fetchCourseById = createAsyncThunk("courses/fetchById",
  async (id, { rejectWithValue }) => {
  try {
    return await courseApi.getById(id);
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

// ADDING A COURSE FROM THE COURSE CREATION FORM
export const createCourse = createAsyncThunk("courses/create",
  async (data, { rejectWithValue }) => {
  try {
    return await courseApi.create(data);
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

// SIGNING UP FOR A COURSE FROM THE COURSE DETAILS PAGE
export const enrollInCourse = createAsyncThunk("courses/enroll",
  async (id, { rejectWithValue }) => {
  try {
    return await courseApi.enroll(id);
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

// KEEPING COURSE DATA READY FOR COURSE COMPONENTS
const courseSlice = createSlice({
  name: "courses",
  initialState: {
    items: [],
    currentCourse: null,
    loading: false,
    error: null,
    actionSuccess: null
  },
  reducers: {
    clearCourseActionState: (state) => {
      state.error = null;
      state.actionSuccess = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchCourseById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourseById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentCourse = action.payload;
      })
      .addCase(fetchCourseById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.actionSuccess = null;
      })
      .addCase(createCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
        state.actionSuccess = "Course created successfully";
      })
      .addCase(createCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(enrollInCourse.fulfilled, (state, action) => {
        state.currentCourse = action.payload;
        state.actionSuccess = "Enrolled successfully";
      })
      .addCase(enrollInCourse.rejected, (state, action) => {
        state.error = action.payload;
      });
  }
});

export const { clearCourseActionState } = courseSlice.actions;
export default courseSlice.reducer;
