import type { RootState } from '../../../app/store';
import type { MealSummary } from '../../meals/types';
import favouritesReducer, {
  initialFavouritesState,
  removeFavourite,
  toggleFavourite,
} from '../favouritesSlice';
import {
  selectFavouriteCount,
  selectFavouriteList,
  selectIsFavourite,
} from '../selectors';

const sampleMealA: MealSummary = {
  id: '52772',
  name: 'Teriyaki Chicken Casserole',
  thumbnail: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
  category: 'Chicken',
};

const sampleMealB: MealSummary = {
  id: '52874',
  name: 'Beef and Mustard Pie',
  thumbnail: 'https://www.themealdb.com/images/media/meals/sytuqu1511553755.jpg',
  category: 'Beef',
};

function makeRootState(favourites = initialFavouritesState): RootState {
  return {
    favourites,
  } as RootState;
}

describe('favouritesSlice', () => {
  it('adds a meal when toggled on empty state', () => {
    const next = favouritesReducer(initialFavouritesState, toggleFavourite(sampleMealA));

    expect(next.items[sampleMealA.id]).toEqual(sampleMealA);
    expect(next.order).toEqual([sampleMealA.id]);
  });

  it('removes a meal by id with removeFavourite', () => {
    const withTwo = favouritesReducer(
      favouritesReducer(initialFavouritesState, toggleFavourite(sampleMealA)),
      toggleFavourite(sampleMealB),
    );

    const next = favouritesReducer(withTwo, removeFavourite(sampleMealA.id));

    expect(next.items[sampleMealA.id]).toBeUndefined();
    expect(next.items[sampleMealB.id]).toEqual(sampleMealB);
    expect(next.order).toEqual([sampleMealB.id]);
  });

  it('returns to empty state when toggled twice', () => {
    const added = favouritesReducer(initialFavouritesState, toggleFavourite(sampleMealA));
    const removed = favouritesReducer(added, toggleFavourite(sampleMealA));

    expect(removed).toEqual(initialFavouritesState);
  });
});

describe('favourites selectors', () => {
  it('returns ordered list, membership flag, and count', () => {
    const state1 = favouritesReducer(initialFavouritesState, toggleFavourite(sampleMealA));
    const state2 = favouritesReducer(state1, toggleFavourite(sampleMealB));
    const rootState = makeRootState(state2);

    expect(selectFavouriteCount(rootState)).toBe(2);
    expect(selectIsFavourite(rootState, sampleMealA.id)).toBe(true);
    expect(selectIsFavourite(rootState, '99999')).toBe(false);
    expect(selectFavouriteList(rootState)).toEqual([sampleMealB, sampleMealA]);
  });
});
