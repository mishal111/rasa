import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY = 'rasa_access_token';

/**
 * Saves the auth access token in the device's secure keychain/keystore.
 */
export async function saveToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token);
}

/**
 * Reads the auth access token from secure storage, or returns null if absent.
 */
export async function getToken(): Promise<string | null> {
  return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
}

/**
 * Removes the auth access token from secure storage.
 */
export async function clearToken(): Promise<void> {
  await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
}
