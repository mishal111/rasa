import type {
  Category,
  MealDetails,
  MealIngredient,
  MealSummary,
  RawCategoriesResponse,
  RawMealDetails,
  RawMealLookupResponse,
  RawMealsFilterResponse,
} from './types';

const MAX_INGREDIENTS = 20;

/**
 * Maps TheMealDB categories response into clean Category models.
 */
export function mapCategories(response: RawCategoriesResponse): Category[] {
  if (!response.categories) {
    return [];
  }

  return response.categories.map((item) => ({
    id: item.idCategory,
    name: item.strCategory,
    thumbnail: item.strCategoryThumb,
  }));
}

/**
 * Maps TheMealDB filter-by-category response into MealSummary models,
 * attaching the active category label.
 */
export function mapMealsByCategory(
  response: RawMealsFilterResponse,
  category: string,
): MealSummary[] {
  if (!response.meals) {
    return [];
  }

  return response.meals.map((item) => ({
    id: item.idMeal,
    name: item.strMeal,
    thumbnail: item.strMealThumb,
    category,
  }));
}

function extractIngredients(raw: RawMealDetails): MealIngredient[] {
  const ingredients: MealIngredient[] = [];

  for (let i = 1; i <= MAX_INGREDIENTS; i += 1) {
    const rawName = raw[`strIngredient${i}`];
    const name = typeof rawName === 'string' ? rawName.trim() : '';
    if (!name) {
      continue;
    }

    const rawMeasure = raw[`strMeasure${i}`];
    const measure = typeof rawMeasure === 'string' ? rawMeasure.trim() : '';
    ingredients.push({ name, measure });
  }

  return ingredients;
}

/**
 * Maps TheMealDB lookup response into a MealDetails model, or returns null
 * when the API returns no matching meal.
 */
export function mapMealDetails(response: RawMealLookupResponse): MealDetails | null {
  const raw = response.meals?.[0];
  if (!raw) {
    return null;
  }

  const youtube = raw.strYoutube?.trim() ?? '';

  return {
    id: raw.idMeal,
    name: raw.strMeal,
    category: raw.strCategory?.trim() ?? '',
    area: raw.strArea?.trim() ?? '',
    instructions: raw.strInstructions?.trim() ?? '',
    thumbnail: raw.strMealThumb?.trim() ?? '',
    youtube: youtube.length > 0 ? youtube : null,
    ingredients: extractIngredients(raw),
  };
}
