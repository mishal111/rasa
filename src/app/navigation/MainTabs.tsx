import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LIKE_ANIMATION_CONFIG } from '../../features/favourites/components/likes';
import { selectFavouriteCount } from '../../features/favourites/selectors';
import { ProfileScreen } from '../../features/profile/screens/ProfileScreen';
import { theme } from '../../shared/theme';
import { useAppSelector } from '../hooks';
import { FavouritesStack } from './FavouritesStack';
import { HomeStack } from './HomeStack';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_BAR_HEIGHT = 56;

interface AnimatedFavouritesTabIconProps {
  color: string;
  size: number;
  count: number;
}

/**
 * Tab icon + count badge that bounces together when the number of saved
 * favourites increases, respecting reduced motion.
 */
function AnimatedFavouritesTabIcon({
  color,
  size,
  count,
}: AnimatedFavouritesTabIconProps) {
  const reducedMotion = useReducedMotion();
  const prevCountRef = useRef(count);
  const scale = useSharedValue(1);

  useEffect(() => {
    const prevCount = prevCountRef.current;
    prevCountRef.current = count;

    if (count > prevCount && !reducedMotion) {
      scale.set(
        withSequence(
          withSpring(
            LIKE_ANIMATION_CONFIG.tabBounceScale,
            LIKE_ANIMATION_CONFIG.tabBounceSpring,
          ),
          withSpring(1, LIKE_ANIMATION_CONFIG.heartSpringSettle),
        ),
      );
    }
  }, [count, reducedMotion, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.tabIconWrapper, animatedStyle]}>
      <Feather name="heart" size={size} color={color} />
      {count > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count > 99 ? '99+' : count}</Text>
        </View>
      ) : null}
    </Animated.View>
  );
}

/**
 * Main bottom tab navigator with Home, Favourites, and Profile tabs using Feather icons.
 */
export function MainTabs() {
  const insets = useSafeAreaInsets();
  const favouriteCount = useAppSelector(selectFavouriteCount);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          height: TAB_BAR_HEIGHT + insets.bottom,
          paddingBottom: insets.bottom > 0 ? insets.bottom : theme.spacing.xs,
          paddingTop: theme.spacing.xs,
        },
        tabBarLabelStyle: {
          ...theme.typography.caption,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Feather name="home" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesStack}
        options={{
          title: 'Favourites',
          tabBarIcon: ({ color, size }) => (
            <AnimatedFavouritesTabIcon color={color} size={size} count={favouriteCount} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <Feather name="user" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabIconWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -theme.spacing.xs,
    right: -theme.spacing.md,
    minWidth: theme.spacing.lg,
    height: theme.spacing.lg,
    paddingHorizontal: theme.spacing.xs,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    ...theme.typography.caption,
    fontWeight: '700',
    color: theme.colors.textOnPrimary,
  },
});
