import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../../shared/theme';
import { AnimatedHeartButton, DoubleTapLike } from '../../favourites/components/likes';
import type { MealSummary } from '../types';

export interface MealCardProps {
  meal: MealSummary;
  onPress: (mealId: string) => void;
  onToggleFavourite?: (meal: MealSummary) => void;
  isFavourite?: boolean;
}

/**
 * Responsive meal card supporting Instagram-style double-tap to like on the photo,
 * single-tap navigation to Details, and an animated heart toggle button.
 */
export function MealCard({
  meal,
  onPress,
  onToggleFavourite,
  isFavourite = false,
}: MealCardProps) {
  const handleDoubleTapLike = () => {
    if (!isFavourite) {
      onToggleFavourite?.(meal);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <DoubleTapLike
          onSingleTap={() => onPress(meal.id)}
          onLike={handleDoubleTapLike}
          style={styles.gestureArea}
        >
          <Image
            source={{ uri: meal.thumbnail }}
            style={styles.image}
            resizeMode="cover"
            accessibilityIgnoresInvertColors
          />
        </DoubleTapLike>

        <AnimatedHeartButton
          isLiked={isFavourite}
          accessibilityLabel={
            isFavourite
              ? `Remove ${meal.name} from favourites`
              : `Add ${meal.name} to favourites`
          }
          onToggle={() => onToggleFavourite?.(meal)}
          style={styles.heartButton}
        />
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={meal.name}
        onPress={() => onPress(meal.id)}
        style={({ pressed }) => [styles.body, pressed && styles.pressed]}
      >
        <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
          {meal.name}
        </Text>
        <Text style={styles.category} numberOfLines={1}>
          {meal.category}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
    ...theme.shadows.card,
  },
  pressed: {
    opacity: 0.85,
  },
  imageWrapper: {
    position: 'relative',
    width: '100%',
    aspectRatio: 4 / 3,
    backgroundColor: theme.colors.surfaceAlt,
  },
  gestureArea: {
    width: '100%',
    height: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  heartButton: {
    position: 'absolute',
    top: theme.spacing.xs,
    right: theme.spacing.xs,
  },
  body: {
    minHeight: theme.minTouchTarget,
    padding: theme.spacing.md,
    gap: theme.spacing.xs,
    justifyContent: 'center',
  },
  title: {
    ...theme.typography.button,
    color: theme.colors.textPrimary,
  },
  category: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
});
