import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { mapCategories, mapMealDetails, mapMealsByCategory } from '../mappers';
import type {
  Category,
  MealDetails,
  MealSummary,
  RawCategoriesResponse,
  RawMealLookupResponse,
  RawMealsFilterResponse,
} from '../types';

export const mealsApi = createApi({
  reducerPath: 'mealsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://www.themealdb.com/api/json/v1/1',
  }),
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => '/categories.php',
      transformResponse: (response: RawCategoriesResponse) => mapCategories(response),
    }),
    getMealsByCategory: builder.query<MealSummary[], string>({
      query: (category) => `/filter.php?c=${encodeURIComponent(category)}`,
      transformResponse: (response: RawMealsFilterResponse, _meta, category) =>
        mapMealsByCategory(response, category),
    }),
    getMealById: builder.query<MealDetails | null, string>({
      query: (id) => `/lookup.php?i=${encodeURIComponent(id)}`,
      transformResponse: (response: RawMealLookupResponse) => mapMealDetails(response),
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetMealsByCategoryQuery,
  useGetMealByIdQuery,
} = mealsApi;
