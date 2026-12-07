import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { MealSummary } from '../meals/types';

export interface FavouritesState {
  items: Record<string, MealSummary>;
  order: string[];
}

export const initialFavouritesState: FavouritesState = {
  items: {},
  order: [],
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: initialFavouritesState,
  reducers: {
    toggleFavourite: (state, action: PayloadAction<MealSummary>) => {
      if (!state.items || Array.isArray(state.items)) {
        state.items = {};
      }
      if (!Array.isArray(state.order)) {
        state.order = [];
      }

      const meal = action.payload;
      if (state.items[meal.id]) {
        delete state.items[meal.id];
        state.order = state.order.filter((id) => id !== meal.id);
      } else {
        state.items[meal.id] = meal;
        state.order = [meal.id, ...state.order];
      }
    },
    removeFavourite: (state, action: PayloadAction<string>) => {
      if (!state.items || Array.isArray(state.items)) {
        state.items = {};
      }
      if (!Array.isArray(state.order)) {
        state.order = [];
      }

      const id = action.payload;
      if (state.items[id]) {
        delete state.items[id];
        state.order = state.order.filter((itemId) => itemId !== id);
      }
    },
  },
});

export const { toggleFavourite, removeFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
