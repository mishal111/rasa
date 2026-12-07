import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface PendingLinkState {
  mealId: string | null;
}

const initialState: PendingLinkState = {
  mealId: null,
};

const pendingLinkSlice = createSlice({
  name: 'pendingLink',
  initialState,
  reducers: {
    setPendingMealId: (state, action: PayloadAction<string | null>) => {
      state.mealId = action.payload;
    },
    clearPendingMealId: (state) => {
      state.mealId = null;
    },
  },
});

export const { setPendingMealId, clearPendingMealId } = pendingLinkSlice.actions;
export default pendingLinkSlice.reducer;
