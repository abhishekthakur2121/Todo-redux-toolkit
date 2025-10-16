import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/toodoSlice';

export const store = configureStore({
  reducer: {
    todo: todoReducer, // ✅ create a named slice in state
  },
});
