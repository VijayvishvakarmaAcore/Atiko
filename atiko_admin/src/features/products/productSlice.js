import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  getLowStockProducts
} from '../../services/productService';

const initialState = {
  products: [],
  lowStock: [],
  isLoading: false,
  isError: false,
  message: '',
};

/* ================= THUNKS ================= */

// Fetch all products
export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async (_, thunkAPI) => {
    try {
      return await getAllProducts();
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

// Add product
export const createProduct = createAsyncThunk(
  'products/add',
  async (data, thunkAPI) => {
    try {
      return await addProduct(data);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

// Update product
export const editProduct = createAsyncThunk(
  'products/update',
  async ({ id, data }, thunkAPI) => {
    try {
      return await updateProduct({ id, data });
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

// Delete product
export const removeProduct = createAsyncThunk(
  'products/delete',
  async (id, thunkAPI) => {
    try {
      return await deleteProduct(id);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

// Low stock
export const fetchLowStockProducts = createAsyncThunk(
  'products/lowStock',
  async (limit, thunkAPI) => {
    try {
      return await getLowStockProducts(limit);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

/* ================= SLICE ================= */

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // FETCH PRODUCTS
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload.data;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // ADD PRODUCT
      .addCase(createProduct.fulfilled, (state, action) => {
        state.products.unshift(action.payload.data);
      })

      // UPDATE PRODUCT
      .addCase(editProduct.fulfilled, (state, action) => {
        state.products = state.products.map((p) =>
          p._id === action.payload.data._id ? action.payload.data : p
        );
      })

      // DELETE PRODUCT
      .addCase(removeProduct.fulfilled, (state, action) => {
        state.products = state.products.filter(
          (p) => p._id !== action.meta.arg
        );
      })

      // LOW STOCK
      .addCase(fetchLowStockProducts.fulfilled, (state, action) => {
        state.lowStock = action.payload.data;
      });
  },
});

export default productSlice.reducer;
