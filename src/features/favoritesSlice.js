import { createSlice } from '@reduxjs/toolkit';

const initial = JSON.parse(localStorage.getItem('favorites_v1')||'[]');

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: { list: initial },
  reducers: {
    addFavorite(state, action){
      if(!state.list.includes(action.payload)){
        state.list.push(action.payload);
      }
      localStorage.setItem('favorites_v1', JSON.stringify(state.list));
    },
    removeFavorite(state, action){
      state.list = state.list.filter(x=>x!==action.payload);
      localStorage.setItem('favorites_v1', JSON.stringify(state.list));
    },
    setFavorites(state, action){
      state.list = action.payload;
      localStorage.setItem('favorites_v1', JSON.stringify(state.list));
    }
  }
});

export const { addFavorite, removeFavorite, setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
