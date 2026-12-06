import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface FavouriteMealSummary {
  id: string;
  name: string;
  thumbnail: string;
  category: string;
}

export interface FavouritesState {
  items: FavouriteMealSummary[];
}

const initialState: FavouritesState = {
  items: [],
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    setFavouritesPlaceholder: (state, action: PayloadAction<FavouriteMealSummary[]>) => {
      state.items = action.payload;
    },
  },
});

export const { setFavouritesPlaceholder } = favouritesSlice.actions;
export default favouritesSlice.reducer;
