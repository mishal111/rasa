import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  useNavigation,
  useRoute,
  type RouteProp,
} from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Controller, useForm } from 'react-hook-form';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch } from '../../../app/hooks';
import type { AuthStackParamList } from '../../../app/navigation/types';
import { Button, TextField } from '../../../shared/components';
import { theme } from '../../../shared/theme';
import { useLoginMutation } from '../api/authApi';
import { completeLogin } from '../authSlice';
import { loginSchema, type LoginFormValues } from '../schemas';

type LoginNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;
type LoginRouteProp = RouteProp<AuthStackParamList, 'Login'>;

function extractApiErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'data' in error) {
    const data = (error as { data?: unknown }).data;
    if (typeof data === 'object' && data !== null && 'message' in data) {
      const message = (data as { message?: unknown }).message;
      if (typeof message === 'string' && message.trim().length > 0) {
        return message;
      }
    }
  }
  return 'Unable to sign in. Please check your credentials and try again.';
}

/**
 * Login screen with Zod validation, inline field errors, password visibility toggle,
 * and secure token persistence via DummyJSON.
 */
export function LoginScreen() {
  const navigation = useNavigation<LoginNavigationProp>();
  const route = useRoute<LoginRouteProp>();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [apiError, setApiError] = React.useState<string | null>(null);

  const isRegisteredRedirect = Boolean(route.params?.registered);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setApiError(null);
    try {
      const response = await login({
        username: values.username.trim(),
        password: values.password,
        expiresInMins: 60,
      }).unwrap();

      await dispatch(
        completeLogin({
          accessToken: response.accessToken,
          user: {
            id: response.id,
            firstName: response.firstName,
            lastName: response.lastName,
            username: response.username,
            email: response.email,
            image: response.image,
          },
        }),
      ).unwrap();
    } catch (err) {
      setApiError(extractApiErrorMessage(err));
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.formContainer}>
            <View style={styles.brandBlock}>
              <Text style={styles.brandTitle}>Rasa</Text>
              <Text style={styles.brandTagline}>Cook something new today</Text>
            </View>

            {isRegisteredRedirect ? (
              <View style={styles.successBanner} accessibilityRole="alert">
                <Feather name="check-circle" size={18} color={theme.colors.success} />
                <Text style={styles.successText}>
                  Account created! Please sign in to continue.
                </Text>
              </View>
            ) : null}

            {apiError ? (
              <View style={styles.errorBanner} accessibilityRole="alert">
                <Feather name="alert-circle" size={18} color={theme.colors.danger} />
                <Text style={styles.errorText}>{apiError}</Text>
              </View>
            ) : null}

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Welcome back</Text>

              <Controller
                control={control}
                name="username"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextField
                    label="Username"
                    placeholder="Enter your username"
                    autoCapitalize="none"
                    autoCorrect={false}
                    textContentType="username"
                    value={value}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    error={errors.username?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextField
                    label="Password"
                    placeholder="Enter your password"
                    isPassword
                    autoCapitalize="none"
                    textContentType="password"
                    value={value}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    error={errors.password?.message}
                  />
                )}
              />

              <Button
                label="Sign in"
                loading={isLoading}
                onPress={() => {
                  handleSubmit(onSubmit)();
                }}
              />
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>New to Rasa?</Text>
              <Button
                label="Create an account"
                variant="text"
                onPress={() => navigation.navigate('Register')}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  formContainer: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    gap: theme.spacing.lg,
  },
  brandBlock: {
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  brandTitle: {
    ...theme.typography.display,
    color: theme.colors.primary,
  },
  brandTagline: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.secondarySoft,
    borderWidth: 1,
    borderColor: theme.colors.success,
    borderRadius: theme.radii.md,
    padding: theme.spacing.md,
  },
  successText: {
    ...theme.typography.caption,
    color: theme.colors.success,
    flex: 1,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.primarySoft,
    borderWidth: 1,
    borderColor: theme.colors.danger,
    borderRadius: theme.radii.md,
    padding: theme.spacing.md,
  },
  errorText: {
    ...theme.typography.caption,
    color: theme.colors.danger,
    flex: 1,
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
  cardTitle: {
    ...theme.typography.title,
    color: theme.colors.textPrimary,
  },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
  },
  footerText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
});
