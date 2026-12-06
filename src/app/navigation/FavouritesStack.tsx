import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { FavouritesScreen } from '../../features/favourites/screens/FavouritesScreen';
import { DetailsScreen } from '../../features/meals/screens/DetailsScreen';
import type { FavouritesStackParamList } from './types';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

/**
 * Favourites tab stack allowing saved meals to open the Details screen.
 */
export function FavouritesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FavouritesList" component={FavouritesScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}
