import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import type {
  FavouritesStackParamList,
  HomeStackParamList,
} from '../../../app/navigation/types';
import { Button, ScreenHeader } from '../../../shared/components';
import { theme } from '../../../shared/theme';

type DetailsRouteProp = RouteProp<HomeStackParamList | FavouritesStackParamList, 'Details'>;
type DetailsNavigationProp = NativeStackNavigationProp<
  HomeStackParamList | FavouritesStackParamList,
  'Details'
>;

/**
 * Placeholder Details screen reading and displaying the typed mealId route param.
 */
export function DetailsScreen() {
  const route = useRoute<DetailsRouteProp>();
  const navigation = useNavigation<DetailsNavigationProp>();
  const { mealId } = route.params;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScreenHeader title="Meal Details" subtitle={`Meal ID: ${mealId}`} />
      <View style={styles.card}>
        <Text style={styles.heading}>Details Placeholder</Text>
        <Text style={styles.body}>
          Received mealId param: <Text style={styles.highlight}>{mealId}</Text>
        </Text>
        <Button label="Go Back" variant="outline" onPress={() => navigation.goBack()} />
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
  highlight: {
    ...theme.typography.heading,
    color: theme.colors.primary,
  },
});
