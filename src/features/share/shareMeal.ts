import { Share } from 'react-native';
import * as Linking from 'expo-linking';

export interface ShareableMeal {
  id: string;
  name: string;
}

/**
 * Opens the native share sheet with a deep link to the given meal.
 */
export async function shareMeal(meal: ShareableMeal): Promise<void> {
  const url = Linking.createURL(`meal/${meal.id}`);

  if (__DEV__) {
    console.log('[Rasa] Generated meal share link:', url);
  }

  await Share.share({
    message: `Try ${meal.name} on Rasa: ${url}`,
  });
}
