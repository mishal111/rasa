import type { LinkingOptions } from '@react-navigation/native';
import * as Linking from 'expo-linking';

import type { RootStackParamList } from './types';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [Linking.createURL('/'), 'rasa://'],
  config: {
    screens: {
      Main: {
        screens: {
          HomeTab: {
            screens: {
              HomeList: 'home',
              Details: {
                path: 'meal/:mealId',
                parse: {
                  mealId: (mealId: string) => String(mealId),
                },
              },
            },
          },
        },
      },
    },
  },
};
