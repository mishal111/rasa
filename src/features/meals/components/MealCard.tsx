import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { theme } from '../../../shared/theme';
import type { MealSummary } from '../types';

export interface MealCardProps {
  meal: MealSummary;
  onPress: (mealId: string) => void;
  onToggleFavourite?: (meal: MealSummary) => void;
  isFavourite?: boolean;
}

/**
 * Responsive meal card displaying a fixed-aspect-ratio photo, overlaid favourite
 * button placeholder, recipe title (max 2 lines), and category label.
 */
export function MealCard({
  meal,
  onPress,
  onToggleFavourite,
  isFavourite = false,
}: MealCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={meal.name}
      onPress={() => onPress(meal.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: meal.thumbnail }}
          style={styles.image}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            isFavourite ? `Remove ${meal.name} from favourites` : `Save ${meal.name} to favourites`
          }
          hitSlop={theme.spacing.xs}
          onPress={(event) => {
            event.stopPropagation();
            onToggleFavourite?.(meal);
          }}
          style={styles.heartButton}
        >
          <View style={styles.heartBadge}>
            <Feather
              name="heart"
              size={18}
              color={isFavourite ? theme.colors.favourite : theme.colors.textSecondary}
            />
          </View>
        </Pressable>
      </View>

      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
          {meal.name}
        </Text>
        <Text style={styles.category} numberOfLines={1}>
          {meal.category}
        </Text>
      </View>
    </Pressable>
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
    opacity: 0.9,
  },
  imageWrapper: {
    position: 'relative',
    width: '100%',
    aspectRatio: 4 / 3,
    backgroundColor: theme.colors.surfaceAlt,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  heartButton: {
    position: 'absolute',
    top: theme.spacing.xs,
    right: theme.spacing.xs,
    minWidth: theme.minTouchTarget,
    minHeight: theme.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartBadge: {
    width: theme.spacing.xl + theme.spacing.sm,
    height: theme.spacing.xl + theme.spacing.sm,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.card,
  },
  body: {
    padding: theme.spacing.md,
    gap: theme.spacing.xs,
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
