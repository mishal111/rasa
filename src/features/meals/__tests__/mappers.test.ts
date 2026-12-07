import { mapCategories, mapMealDetails, mapMealsByCategory } from '../mappers';

describe('mapCategories', () => {
  it('maps categories and handles null', () => {
    expect(mapCategories({ categories: null })).toEqual([]);
    expect(
      mapCategories({
        categories: [
          {
            idCategory: '1',
            strCategory: 'Beef',
            strCategoryThumb: 'https://example.com/beef.png',
          },
        ],
      }),
    ).toEqual([
      {
        id: '1',
        name: 'Beef',
        thumbnail: 'https://example.com/beef.png',
      },
    ]);
  });
});

describe('mapMealsByCategory', () => {
  it('attaches category to each meal summary and handles null', () => {
    expect(mapMealsByCategory({ meals: null }, 'Seafood')).toEqual([]);
    expect(
      mapMealsByCategory(
        {
          meals: [
            {
              idMeal: '52772',
              strMeal: 'Teriyaki Chicken Casserole',
              strMealThumb: 'https://example.com/meal.jpg',
            },
          ],
        },
        'Chicken',
      ),
    ).toEqual([
      {
        id: '52772',
        name: 'Teriyaki Chicken Casserole',
        thumbnail: 'https://example.com/meal.jpg',
        category: 'Chicken',
      },
    ]);
  });
});

describe('mapMealDetails', () => {
  it('returns null when meals is null or empty', () => {
    expect(mapMealDetails({ meals: null })).toBeNull();
    expect(mapMealDetails({ meals: [] })).toBeNull();
  });

  it('collects non-empty ingredients and measures across 1..20', () => {
    const result = mapMealDetails({
      meals: [
        {
          idMeal: '52772',
          strMeal: 'Teriyaki Chicken Casserole',
          strCategory: 'Chicken',
          strArea: 'Japanese',
          strInstructions: 'Step 1\nStep 2',
          strMealThumb: 'https://example.com/meal.jpg',
          strYoutube: '   ',
          strIngredient1: 'Soy Sauce',
          strMeasure1: '3/4 cup',
          strIngredient2: '  ',
          strMeasure2: '1 tsp',
          strIngredient3: null,
          strMeasure3: null,
          strIngredient20: 'Sesame Seeds',
          strMeasure20: '1 tbsp',
        },
      ],
    });

    expect(result).toEqual({
      id: '52772',
      name: 'Teriyaki Chicken Casserole',
      category: 'Chicken',
      area: 'Japanese',
      instructions: 'Step 1\nStep 2',
      thumbnail: 'https://example.com/meal.jpg',
      youtube: null,
      ingredients: [
        { name: 'Soy Sauce', measure: '3/4 cup' },
        { name: 'Sesame Seeds', measure: '1 tbsp' },
      ],
    });
  });
});
