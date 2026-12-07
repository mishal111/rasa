import React, { useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { HomeStackParamList } from '../../../app/navigation/types';
import { EmptyView, ErrorView, LoadingView, ScreenHeader } from '../../../shared/components';
import { theme } from '../../../shared/theme';
import { toggleFavourite } from '../../favourites/favouritesSlice';
import { useGetCategoriesQuery, useGetMealsByCategoryQuery } from '../api/mealsApi';
import { CategoryChip } from '../components/CategoryChip';
import { MealCard } from '../components/MealCard';

type HomeListNavigationProp = NativeStackNavigationProp<HomeStackParamList, 'HomeList'>;

const TABLET_BREAKPOINT = 600;

/**
 * Home feed screen displaying personalized greeting, horizontal category chips,
 * and a responsive 2/3-column grid of meals from TheMealDB.
 */
export function HomeListScreen() {
  const navigation = useNavigation<HomeListNavigationProp>();
  const { width } = useWindowDimensions();
  const numColumns = width > TABLET_BREAKPOINT ? 3 : 2;

  const dispatch = useAppDispatch();
  const firstName = useAppSelector((state) => state.auth.user?.firstName ?? 'Chef');
  const favouriteItems = useAppSelector((state) => state.favourites.items);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const {
    data: categories = [],
    isLoading: isLoadingCategories,
    isError: isCategoriesError,
    refetch: refetchCategories,
  } = useGetCategoriesQuery();

  const activeCategory = selectedCategory ?? categories[0]?.name ?? null;

  const {
    data: meals = [],
    isLoading: isLoadingMeals,
    isFetching: isFetchingMeals,
    isError: isMealsError,
    refetch: refetchMeals,
  } = useGetMealsByCategoryQuery(activeCategory ?? '', {
    skip: !activeCategory,
  });

  const handleOpenDetails = (mealId: string) => {
    navigation.navigate('Details', { mealId });
  };

  const handleRefresh = () => {
    if (isCategoriesError || categories.length === 0) {
      refetchCategories();
      return;
    }
    if (activeCategory) {
      refetchMeals();
    }
  };

  const renderContent = () => {
    if (isLoadingCategories || (isLoadingMeals && meals.length === 0)) {
      return <LoadingView message="Loading recipes..." />;
    }

    if (isCategoriesError && categories.length === 0) {
      return (
        <ErrorView
          message="Could not load recipe categories. Check your connection."
          onRetry={refetchCategories}
        />
      );
    }

    if (isMealsError && meals.length === 0) {
      return (
        <ErrorView
          message="Could not load meals for this category."
          onRetry={refetchMeals}
        />
      );
    }

    if (meals.length === 0) {
      return (
        <EmptyView
          icon="inbox"
          title="No meals found"
          subtitle="Try picking another category above."
        />
      );
    }

    const columnWidthPercent = `${100 / numColumns}%` as const;

    return (
      <FlatList
        key={`meals-grid-${numColumns}`}
        data={meals}
        numColumns={numColumns}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.gridContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isFetchingMeals && !isLoadingMeals}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
        renderItem={({ item }) => (
          <View style={[styles.gridItem, { flexBasis: columnWidthPercent, maxWidth: columnWidthPercent }]}>
            <MealCard
              meal={item}
              isFavourite={Boolean(favouriteItems[item.id])}
              onToggleFavourite={(meal) => dispatch(toggleFavourite(meal))}
              onPress={handleOpenDetails}
            />
          </View>
        )}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.headerWrapper}>
        <ScreenHeader title={`Hi, ${firstName}`} subtitle="What are we cooking today?" />
      </View>

      {categories.length > 0 ? (
        <View style={styles.chipsContainer}>
          <FlatList
            horizontal
            data={categories}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsContent}
            renderItem={({ item }) => (
              <CategoryChip
                label={item.name}
                selected={item.name === activeCategory}
                onPress={() => setSelectedCategory(item.name)}
              />
            )}
          />
        </View>
      ) : null}

      <View style={styles.listWrapper}>{renderContent()}</View>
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
  chipsContainer: {
    paddingVertical: theme.spacing.sm,
  },
  chipsContent: {
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  listWrapper: {
    flex: 1,
  },
  gridContent: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  gridItem: {
    padding: theme.spacing.xs,
  },
});
