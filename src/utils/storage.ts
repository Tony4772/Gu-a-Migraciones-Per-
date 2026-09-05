import { Preferences } from '@capacitor/preferences';

export const storage = {
  async get<T>(key: string, defaultValue: T): Promise<T> {
    try {
      const { value } = await Preferences.get({ key });
      if (value !== null && value !== undefined) {
        return JSON.parse(value) as T;
      }
    } catch (e) {
      console.warn('Preferences get error', e);
    }
    try {
      const localVal = localStorage.getItem(key);
      if (localVal) {
        return JSON.parse(localVal) as T;
      }
    } catch (e) {
      console.error('Storage get error', e);
    }
    return defaultValue;
  },

  async set<T>(key: string, value: T): Promise<void> {
    const stringVal = JSON.stringify(value);
    try {
      await Preferences.set({ key, value: stringVal });
    } catch {
      // Fallback
    }
    try {
      localStorage.setItem(key, stringVal);
    } catch (e) {
      console.error('Storage set error', e);
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await Preferences.remove({ key });
    } catch {}
    try {
      localStorage.removeItem(key);
    } catch {}
  },

  async clear(keys: string[]): Promise<void> {
    await Promise.all(keys.map(key => this.remove(key)));
  }
};
