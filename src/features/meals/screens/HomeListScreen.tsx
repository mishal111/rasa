import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppSelector } from '../../../app/hooks';
import type { HomeStackParamList } from '../../../app/navigation/types';
import { Button, ScreenHeader } from '../../../shared/components';
import { theme } from '../../../shared/theme';

type HomeListNavigationProp = NativeStackNavigationProp<HomeStackParamList, 'HomeList'>;

/**
 * Placeholder Home screen for verifying Home stack navigation.
 */
export function HomeListScreen() {
  const navigation = useNavigation<HomeListNavigationProp>();
  const firstName = useAppSelector((state) => state.auth.user?.firstName ?? 'Chef');

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScreenHeader title={`Hi, ${firstName}`} subtitle="What are we cooking today?" />
      <View style={styles.card}>
        <Text style={styles.heading}>Home Feed Placeholder</Text>
        <Text style={styles.body}>
          Category chips and the responsive meal grid will live here.
        </Text>
        <Button
          label="Open Sample Meal (52772)"
          onPress={() => navigation.navigate('Details', { mealId: '52772' })}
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
