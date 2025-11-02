import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../api/weatherService';
import { getCache, setCache } from '../utils/cache';

// 🔹 Async thunk to fetch city data
export const fetchCityData = createAsyncThunk(
  'weather/fetchCityData',
  async ({ q, days = 7 }) => {
    console.log('🌍 Fetching weather for', q);

    const cacheKey = `city:${q.toLowerCase().replace(/\s+/g, '')}:d${days}`;
    const cached = getCache(cacheKey);
    if (cached) {
      console.log('⚡ Using cached data for', q);
      return cached;
    }

    // Fetch from WeatherAPI
    const t0 = performance.now();
    const current = await api.fetchCurrent(q);
    const forecast = await api.fetchForecast(q, days);
    const t1 = performance.now();

    console.log(`✅ API fetched ${q} in ${(t1 - t0).toFixed(0)}ms`);

    const payload = { q, current, forecast };
    setCache(cacheKey, payload);
    return payload;
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    cities: {},
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCityData.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCityData.fulfilled, (state, action) => {
        const { q, current, forecast } = action.payload;
        const key = q.toLowerCase().replace(/\s+/g, '').replace(/,/g, '');
        state.cities[key] = { current, forecast };
        state.status = 'succeeded';
        state.error = null;
      })
      .addCase(fetchCityData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default weatherSlice.reducer;
