import React, { useRef } from 'react';
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import {
  useNavigation,
  useRoute,
  type NavigationProp,
  type RouteProp,
} from '@react-navigation/native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type {
  FavouritesStackParamList,
  HomeStackParamList,
  RootStackParamList,
} from '../../../app/navigation/types';
import { Button, EmptyView, ErrorView, LoadingView } from '../../../shared/components';
import { theme } from '../../../shared/theme';
import {
  AnimatedHeartButton,
  DoubleTapLike,
  FloatingHearts,
  LikeCounterPill,
  type FloatingHeartsHandle,
} from '../../favourites/components/likes';
import { toggleFavourite } from '../../favourites/favouritesSlice';
import { selectIsFavourite } from '../../favourites/selectors';
import { shareMeal } from '../../share/shareMeal';
import { useGetMealByIdQuery } from '../api/mealsApi';

type DetailsRouteProp = RouteProp<HomeStackParamList | FavouritesStackParamList, 'Details'>;

const TABLET_CONTENT_MAX_WIDTH = 640;

/**
 * Splits raw instructions text on line breaks and removes blank lines.
 */
function parseInstructionSteps(instructions: string): string[] {
  return instructions
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

/**
 * Full recipe details screen with double-tap to like on the hero photo,
 * TikTok-style floating hearts pool, animated heart toggle, ingredients, and instructions.
 */
export function DetailsScreen() {
  const route = useRoute<DetailsRouteProp>();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const dispatch = useAppDispatch();
  const { mealId } = route.params;

  const floatingHeartsRef = useRef<FloatingHeartsHandle | null>(null);
  const heroHeight = Math.max(220, Math.min(340, Math.round(height * 0.38)));

  const isFavourite = useAppSelector((state) => selectIsFavourite(state, mealId));

  const { data: meal, isLoading, isError, refetch } = useGetMealByIdQuery(mealId);

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Main', {
        screen: 'HomeTab',
        params: { screen: 'HomeList' },
      });
    }
  };

  const handleGoHome = () => {
    navigation.navigate('Main', {
      screen: 'HomeTab',
      params: { screen: 'HomeList' },
    });
  };

  const handleShare = async () => {
    if (!meal) {
      return;
    }
    try {
      await shareMeal({ id: meal.id, name: meal.name });
    } catch {
      // Ignore user cancellation
    }
  };

  const handleOpenYoutube = async () => {
    if (!meal?.youtube) {
      return;
    }
    const supported = await Linking.canOpenURL(meal.youtube);
    if (supported) {
      await Linking.openURL(meal.youtube);
    }
  };

  const handleToggleLike = () => {
    if (!meal) {
      return;
    }
    dispatch(
      toggleFavourite({
        id: meal.id,
        name: meal.name,
        thumbnail: meal.thumbnail,
        category: meal.category,
      }),
    );
  };

  const handleDoubleTapLike = () => {
    if (!isFavourite) {
      handleToggleLike();
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.stateContainer}>
        <LoadingView message="Loading recipe..." />
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.stateContainer}>
        <ErrorView
          message="Could not load this recipe. Please check your connection."
          onRetry={refetch}
        />
      </SafeAreaView>
    );
  }

  if (!meal) {
    return (
      <SafeAreaView style={styles.stateContainer}>
        <EmptyView
          icon="alert-circle"
          title="Recipe not found"
          subtitle="We couldn't find a recipe matching that link."
          actionLabel="Go Home"
          onAction={handleGoHome}
        />
      </SafeAreaView>
    );
  }

  const steps = parseInstructionSteps(meal.instructions);

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: insets.bottom + theme.spacing.xl }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.heroContainer, { height: heroHeight }]}>
          <DoubleTapLike
            onLike={handleDoubleTapLike}
            onDoubleTapAt={(x, y) => floatingHeartsRef.current?.spawnAt(x, y)}
            style={styles.heroGestureArea}
          >
            <Image
              source={{ uri: meal.thumbnail }}
              style={styles.heroImage}
              resizeMode="cover"
              accessibilityIgnoresInvertColors
            />
          </DoubleTapLike>

          <FloatingHearts ref={floatingHeartsRef} />

          <View
            style={[
              styles.heroActions,
              { top: insets.top + theme.spacing.sm },
            ]}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              hitSlop={theme.spacing.xs}
              onPress={handleGoBack}
              style={({ pressed }) => [styles.heroButton, pressed && styles.pressed]}
            >
              <Feather name="arrow-left" size={22} color={theme.colors.textPrimary} />
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Share ${meal.name}`}
              hitSlop={theme.spacing.xs}
              onPress={handleShare}
              style={({ pressed }) => [styles.heroButton, pressed && styles.pressed]}
            >
              <Feather name="share-2" size={20} color={theme.colors.textPrimary} />
            </Pressable>
          </View>
        </View>

        <View style={styles.sheet}>
          <View style={styles.contentContainer}>
            <View style={styles.titleRow}>
              <Text style={styles.title}>{meal.name}</Text>
              <AnimatedHeartButton
                isLiked={isFavourite}
                size={20}
                accessibilityLabel={
                  isFavourite
                    ? `Remove ${meal.name} from favourites`
                    : `Add ${meal.name} to favourites`
                }
                onToggle={handleToggleLike}
              />
            </View>

            <View style={styles.chipsRow}>
              {meal.category ? (
                <View style={styles.categoryChip}>
                  <Text style={styles.categoryChipText}>{meal.category}</Text>
                </View>
              ) : null}
              {meal.area ? (
                <View style={styles.areaChip}>
                  <Feather name="map-pin" size={14} color={theme.colors.secondary} />
                  <Text style={styles.areaChipText}>{meal.area}</Text>
                </View>
              ) : null}
              <LikeCounterPill isLiked={isFavourite} />
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Ingredients</Text>
              <View style={styles.ingredientsCard}>
                {meal.ingredients.map((ingredient, index) => (
                  <View
                    key={`${ingredient.name}-${index}`}
                    style={[
                      styles.ingredientRow,
                      index < meal.ingredients.length - 1 && styles.ingredientDivider,
                    ]}
                  >
                    <Text style={styles.ingredientName}>{ingredient.name}</Text>
                    <Text style={styles.ingredientMeasure}>{ingredient.measure}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Instructions</Text>
              <View style={styles.stepsList}>
                {steps.map((step, index) => (
                  <View key={`step-${index}`} style={styles.stepRow}>
                    <View style={styles.stepBadge}>
                      <Text style={styles.stepNumber}>{index + 1}</Text>
                    </View>
                    <Text style={styles.stepText}>{step}</Text>
                  </View>
                ))}
              </View>
            </View>

            {meal.youtube ? (
              <View style={styles.youtubeSection}>
                <Button
                  label="Watch on YouTube"
                  variant="outline"
                  onPress={handleOpenYoutube}
                />
              </View>
            ) : null}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  stateContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flex: 1,
  },
  heroContainer: {
    position: 'relative',
    width: '100%',
    backgroundColor: theme.colors.surfaceAlt,
  },
  heroGestureArea: {
    width: '100%',
    height: '100%',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroActions: {
    position: 'absolute',
    left: theme.spacing.lg,
    right: theme.spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroButton: {
    minWidth: theme.minTouchTarget,
    minHeight: theme.minTouchTarget,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.surfaceOverlay,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.card,
  },
  pressed: {
    opacity: 0.82,
  },
  sheet: {
    marginTop: -theme.spacing.xl,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
    backgroundColor: theme.colors.background,
    paddingTop: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
  },
  contentContainer: {
    width: '100%',
    maxWidth: TABLET_CONTENT_MAX_WIDTH,
    alignSelf: 'center',
    gap: theme.spacing.lg,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  title: {
    ...theme.typography.display,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  categoryChip: {
    backgroundColor: theme.colors.primarySoft,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radii.pill,
  },
  categoryChipText: {
    ...theme.typography.caption,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  areaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    backgroundColor: theme.colors.secondarySoft,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radii.pill,
  },
  areaChipText: {
    ...theme.typography.caption,
    fontWeight: '600',
    color: theme.colors.secondary,
  },
  section: {
    gap: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.heading,
    color: theme.colors.textPrimary,
  },
  ingredientsCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.lg,
    ...theme.shadows.card,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.md,
  },
  ingredientDivider: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  ingredientName: {
    ...theme.typography.body,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  ingredientMeasure: {
    ...theme.typography.caption,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    textAlign: 'right',
  },
  stepsList: {
    gap: theme.spacing.md,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    ...theme.shadows.card,
  },
  stepBadge: {
    width: theme.spacing.xl,
    height: theme.spacing.xl,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.xs / 2,
  },
  stepNumber: {
    ...theme.typography.caption,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  stepText: {
    ...theme.typography.body,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  youtubeSection: {
    paddingTop: theme.spacing.sm,
  },
});
