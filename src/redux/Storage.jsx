import AsyncStorage from "@react-native-async-storage/async-storage";

// Build a unique storage key based on userId (Google UID or email)
const getStorageKey = (userId) => `MOVIES_STATE_${userId}`;

export const saveMoviesState = async (userId, state) => {
  try {
    const key = getStorageKey(userId);
    await AsyncStorage.setItem(key, JSON.stringify(state));
  } catch (error) {
    console.error("Error saving movies state:", error);
  }
};

export const loadMoviesState = async (userId) => {
  try {
    const key = getStorageKey(userId);
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : { watchlist: [], liked: [] };
  } catch (error) {
    console.error("Error loading movies state:", error);
    return { watchlist: [], liked: [] };
  }
};

export const clearMoviesState = async (userId) => {
  try {
    const key = getStorageKey(userId);
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error("Error clearing movies state:", error);
  }
};
