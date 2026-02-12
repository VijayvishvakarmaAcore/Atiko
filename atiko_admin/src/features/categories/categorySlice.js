import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from '../../services/categoryService';

const initialState = {
  categories: [],
  isLoading: false,
  isError: false,
  message: '',
};

/* ================= THUNKS ================= */

// FETCH categories
export const fetchCategories = createAsyncThunk(
  'categories/fetchAll',
  async (_, thunkAPI) => {
    try {
      return await getAllCategories();
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

// ADD category
export const createCategory = createAsyncThunk(
  'categories/add',
  async (data, thunkAPI) => {
    try {
      return await addCategory(data);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

// UPDATE category
export const editCategory = createAsyncThunk(
  'categories/update',
  async ({ id, data }, thunkAPI) => {
    try {
      return await updateCategory({ id, data });
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

// DELETE category
export const removeCategory = createAsyncThunk(
  'categories/delete',
  async (id, thunkAPI) => {
    try {
      return await deleteCategory(id);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

/* ================= SLICE ================= */

const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // FETCH
      .addCase(fetchCategories.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.categories = action.payload.data;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // ADD
      .addCase(createCategory.fulfilled, (state, action) => {
        state.categories.unshift(action.payload.data);
      })

      // UPDATE
      .addCase(editCategory.fulfilled, (state, action) => {
        state.categories = state.categories.map((c) =>
          c._id === action.payload.data._id ? action.payload.data : c
        );
      })

      // DELETE
      .addCase(removeCategory.fulfilled, (state, action) => {
        state.categories = state.categories.filter(
          (c) => c._id !== action.meta.arg
        );
      });
  },
});

export default categorySlice.reducer;
