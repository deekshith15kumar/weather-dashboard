import { createSlice } from '@reduxjs/toolkit';

const settingsSlice = createSlice({
  name: 'settings',
  initialState: {
    unit: 'C', // Default = Celsius
    refreshInterval: 60, // seconds
  },
  reducers: {
    toggleUnit(state) {
      state.unit = state.unit === 'C' ? 'F' : 'C';
    },
    setUnit(state, action) {
      state.unit = action.payload;
    },
    setRefreshInterval(state, action) {
      state.refreshInterval = action.payload;
    },
  },
});

export const { toggleUnit, setUnit, setRefreshInterval } = settingsSlice.actions;
export default settingsSlice.reducer;
