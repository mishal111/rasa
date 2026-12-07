import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { Button, ScreenHeader } from '../../../shared/components';
import { theme } from '../../../shared/theme';
import { logoutUser } from '../../auth/authSlice';

function getInitials(firstName?: string, lastName?: string): string {
  const first = firstName?.trim().charAt(0).toUpperCase() ?? '';
  const last = lastName?.trim().charAt(0).toUpperCase() ?? '';
  return `${first}${last}` || 'R';
}

/**
 * Profile screen showing user avatar initials, account details, and a Logout button.
 */
export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const initials = getInitials(user?.firstName, user?.lastName);
  const fullName = user ? `${user.firstName} ${user.lastName}` : 'Rasa User';

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await dispatch(logoutUser()).unwrap();
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentContainer}>
          <ScreenHeader title="Profile" subtitle="Your Rasa account" />

          <View style={styles.card}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>

            <View style={styles.infoBlock}>
              <Text style={styles.fullName}>{fullName}</Text>
              {user?.username ? <Text style={styles.metaText}>@{user.username}</Text> : null}
              {user?.email ? <Text style={styles.metaText}>{user.email}</Text> : null}
            </View>
          </View>

          <View style={styles.actionsCard}>
            <View style={styles.row}>
              <Feather name="log-out" size={18} color={theme.colors.danger} />
              <Text style={styles.actionHint}>Sign out of this device securely</Text>
            </View>
            <Button
              label="Logout"
              variant="outline"
              tone="danger"
              loading={isLoggingOut}
              onPress={handleLogout}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: theme.spacing.lg,
  },
  contentContainer: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    gap: theme.spacing.lg,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.xl,
    alignItems: 'center',
    gap: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  avatar: {
    width: theme.spacing.xxl * 2 + theme.spacing.md,
    height: theme.spacing.xxl * 2 + theme.spacing.md,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...theme.typography.display,
    color: theme.colors.primary,
  },
  infoBlock: {
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  fullName: {
    ...theme.typography.title,
    color: theme.colors.textPrimary,
  },
  metaText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  actionsCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  actionHint: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
});
