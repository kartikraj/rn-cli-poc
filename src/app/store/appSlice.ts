/**
 * Minimal appSlice demonstrating the Redux Toolkit pattern.
 * Currently holds a single `appReady` boolean flag.
 */
import { createSlice } from '@reduxjs/toolkit';

interface AppState {
  appReady: boolean;
}

const initialState: AppState = {
  appReady: true,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {},
});

export default appSlice.reducer;
