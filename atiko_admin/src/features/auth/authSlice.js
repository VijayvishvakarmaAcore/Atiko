import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginAdmin} from '../../services/authService';

const initialState = {
  admin: null,
  token: null,
  isLoading: false,
  isError: false,
  message: '',
};

export const login = createAsyncThunk(
  'auth/login',
  async (data, thunkAPI) => {
    try {
      return await loginAdmin(data);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Login failed'
      );
    }
  }
);



const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.admin = null;
      state.token = null;
      localStorage.removeItem('token');
    },
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.admin = action.payload.admin;
        state.token = action.payload.token;
        state.message = action.payload.message;
        localStorage.setItem('token', action.payload.token);
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

  
      
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
