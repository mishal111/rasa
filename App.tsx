import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import {
  Button,
  EmptyView,
  ErrorView,
  LoadingView,
  ScreenHeader,
  TextField,
} from './src/shared/components';
import { theme } from './src/shared/theme';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoadingBtn, setIsLoadingBtn] = useState(false);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <ScreenHeader
            title="Rasa"
            subtitle="Design System & Component Preview"
            rightSlot={<Feather name="heart" size={22} color={theme.colors.primary} />}
          />

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Buttons</Text>
            <Button
              label="Primary Button"
              onPress={() => setIsLoadingBtn((prev) => !prev)}
            />
            <Button
              label="Outline Button"
              variant="outline"
              onPress={() => {}}
            />
            <Button
              label="Danger Outline"
              variant="outline"
              tone="danger"
              onPress={() => {}}
            />
            <Button
              label="Text Button"
              variant="text"
              onPress={() => {}}
            />
            <Button
              label="Loading State"
              loading={isLoadingBtn}
              onPress={() => setIsLoadingBtn((prev) => !prev)}
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Text Fields</Text>
            <TextField
              label="Username"
              placeholder="Enter your username"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
            />
            <TextField
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              isPassword
            />
            <TextField
              label="Field With Error"
              placeholder="Invalid input"
              value="ab"
              editable={false}
              error="Username must be at least 3 characters"
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Loading State</Text>
            <LoadingView message="Fetching delicious recipes..." style={styles.compactState} />
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Error State</Text>
            <ErrorView
              message="Could not load meals. Check your connection."
              onRetry={() => {}}
              style={styles.compactState}
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Empty State</Text>
            <EmptyView
              icon="heart"
              title="No favourites yet"
              subtitle="Tap the heart on any recipe to save it here."
              actionLabel="Browse Meals"
              onAction={() => {}}
              style={styles.compactState}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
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
  sectionTitle: {
    ...theme.typography.heading,
    color: theme.colors.textPrimary,
  },
  compactState: {
    flex: 0,
    paddingVertical: theme.spacing.lg,
  },
});
