import { createSelector } from '@reduxjs/toolkit';

import type { RootState } from '../../app/store';
import type { MealSummary } from '../meals/types';

const selectFavouritesItems = (state: RootState) => state.favourites.items;
const selectFavouritesOrder = (state: RootState) => state.favourites.order;

/**
 * Returns saved favourite meals ordered from most recently added to oldest.
 */
export const selectFavouriteList = createSelector(
  [selectFavouritesItems, selectFavouritesOrder],
  (items, order): MealSummary[] =>
    order
      .map((id) => items[id])
      .filter((meal): meal is MealSummary => Boolean(meal)),
);

/**
 * Returns true if the given meal ID is currently saved in favourites.
 */
export const selectIsFavourite = (state: RootState, mealId: string): boolean =>
  Boolean(state.favourites.items[mealId]);

/**
 * Returns the total number of saved favourite meals.
 */
export const selectFavouriteCount = (state: RootState): number =>
  state.favourites.order.length;
