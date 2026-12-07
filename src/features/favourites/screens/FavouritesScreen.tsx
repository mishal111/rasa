import React from 'react';
import { FlatList, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type {
  FavouritesStackParamList,
  RootStackParamList,
} from '../../../app/navigation/types';
import { EmptyView, ScreenHeader } from '../../../shared/components';
import { theme } from '../../../shared/theme';
import { MealCard } from '../../meals/components/MealCard';
import { toggleFavourite } from '../favouritesSlice';
import { selectFavouriteList } from '../selectors';

type FavouritesNavigationProp = NativeStackNavigationProp<
  FavouritesStackParamList,
  'FavouritesList'
>;

const TABLET_BREAKPOINT = 600;

/**
 * Favourites screen rendering saved meals from Redux persist in a responsive grid.
 */
export function FavouritesScreen() {
  const navigation = useNavigation<FavouritesNavigationProp>();
  const rootNavigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { width } = useWindowDimensions();
  const numColumns = width > TABLET_BREAKPOINT ? 3 : 2;

  const dispatch = useAppDispatch();
  const favourites = useAppSelector(selectFavouriteList);

  const handleOpenDetails = (mealId: string) => {
    navigation.navigate('Details', { mealId });
  };

  const handleGoHome = () => {
    rootNavigation.navigate('Main', {
      screen: 'HomeTab',
      params: { screen: 'HomeList' },
    });
  };

  const columnWidthPercent = `${100 / numColumns}%` as const;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.headerWrapper}>
        <ScreenHeader
          title="Favourites"
          subtitle={
            favourites.length === 0
              ? 'Save recipes you love'
              : `${favourites.length} saved ${favourites.length === 1 ? 'recipe' : 'recipes'}`
          }
        />
      </View>

      {favourites.length === 0 ? (
        <EmptyView
          icon="heart"
          title="No favourites yet"
          subtitle="Tap the heart on any recipe to save it for quick access."
          actionLabel="Explore Meals"
          onAction={handleGoHome}
        />
      ) : (
        <FlatList
          key={`favs-grid-${numColumns}`}
          data={favourites}
          numColumns={numColumns}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.gridContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View
              style={[
                styles.gridItem,
                { flexBasis: columnWidthPercent, maxWidth: columnWidthPercent },
              ]}
            >
              <MealCard
                meal={item}
                isFavourite
                onToggleFavourite={(meal) => dispatch(toggleFavourite(meal))}
                onPress={handleOpenDetails}
              />
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  headerWrapper: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
  },
  gridContent: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  gridItem: {
    padding: theme.spacing.xs,
  },
});
