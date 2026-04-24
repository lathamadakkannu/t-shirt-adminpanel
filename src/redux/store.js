import { configureStore } from '@reduxjs/toolkit';
import loadingReducer from './slices/loadingSlice'; // Update the path if necessary
import authReducer from './slices/authSlice'; // Example: Include other reducers

const store = configureStore({
  reducer: {
    loading: loadingReducer, // Add loading reducer
    auth: authReducer, // Add other reducers if required
  },
});

export default store;
