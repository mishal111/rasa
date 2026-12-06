export interface Category {
  id: string;
  name: string;
  thumbnail: string;
}

export interface MealSummary {
  id: string;
  name: string;
  thumbnail: string;
  category: string;
}

export interface MealIngredient {
  name: string;
  measure: string;
}

export interface MealDetails {
  id: string;
  name: string;
  category: string;
  area: string;
  instructions: string;
  thumbnail: string;
  youtube: string | null;
  ingredients: MealIngredient[];
}

export interface RawCategory {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription?: string;
}

export interface RawCategoriesResponse {
  categories: RawCategory[] | null;
}

export interface RawMealSummary {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

export interface RawMealsFilterResponse {
  meals: RawMealSummary[] | null;
}

export interface RawMealDetails {
  idMeal: string;
  strMeal: string;
  strCategory: string | null;
  strArea: string | null;
  strInstructions: string | null;
  strMealThumb: string | null;
  strYoutube: string | null;
  [key: string]: string | null | undefined;
}

export interface RawMealLookupResponse {
  meals: RawMealDetails[] | null;
}
