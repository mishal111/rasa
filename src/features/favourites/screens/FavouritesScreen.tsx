import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { FavouritesStackParamList } from '../../../app/navigation/types';
import { Button, ScreenHeader } from '../../../shared/components';
import { theme } from '../../../shared/theme';

type FavouritesNavigationProp = NativeStackNavigationProp<
  FavouritesStackParamList,
  'FavouritesList'
>;

/**
 * Placeholder Favourites screen inside its own stack so it can navigate to Details.
 */
export function FavouritesScreen() {
  const navigation = useNavigation<FavouritesNavigationProp>();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScreenHeader title="Favourites" subtitle="Your saved recipes" />
      <View style={styles.card}>
        <Text style={styles.heading}>Favourites Placeholder</Text>
        <Text style={styles.body}>
          Persisted favourite meals will appear here.
        </Text>
        <Button
          label="Open Sample Meal (52874)"
          onPress={() => navigation.navigate('Details', { mealId: '52874' })}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  heading: {
    ...theme.typography.heading,
    color: theme.colors.textPrimary,
  },
  body: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
});
