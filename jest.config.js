module.exports = {
  preset: '@react-native/jest-preset',
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|react-native-screens|react-native-safe-area-context|react-native-vector-icons|react-native-reanimated|react-native-worklets|react-native-keychain|@react-native-async-storage/async-storage|@reduxjs/toolkit|immer|react-redux|redux-persist)/)',
  ],
};
