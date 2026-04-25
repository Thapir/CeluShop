import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  CART: '@ecommerce_cart',
  USER: '@ecommerce_user',
  FAVORITES: '@ecommerce_favorites',
  ORDERS: '@ecommerce_orders',
};

export const StorageService = {
  async get<T>(key: string): Promise<T | null> {
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  },

  async set<T>(key: string, value: T): Promise<void> {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },

  async remove(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
  },

  async clear(): Promise<void> {
    await AsyncStorage.clear();
  },

  KEYS,
};
