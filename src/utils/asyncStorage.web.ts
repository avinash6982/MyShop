// Simple web-compatible AsyncStorage implementation
class WebAsyncStorage {
  private storage = new Map<string, string>();

  async getItem(key: string): Promise<string | null> {
    try {
      return this.storage.get(key) || null;
    } catch {
      return null;
    }
  }

  async setItem(key: string, value: string): Promise<void> {
    try {
      this.storage.set(key, value);
    } catch {
      // Ignore errors
    }
  }

  async removeItem(key: string): Promise<void> {
    try {
      this.storage.delete(key);
    } catch {
      // Ignore errors
    }
  }

  async clear(): Promise<void> {
    try {
      this.storage.clear();
    } catch {
      // Ignore errors
    }
  }

  async getAllKeys(): Promise<string[]> {
    try {
      return Array.from(this.storage.keys());
    } catch {
      return [];
    }
  }

  async multiGet(keys: string[]): Promise<[string, string | null][]> {
    try {
      return keys.map(key => [key, this.storage.get(key) || null]);
    } catch {
      return keys.map(key => [key, null]);
    }
  }

  async multiSet(keyValuePairs: [string, string][]): Promise<void> {
    try {
      keyValuePairs.forEach(([key, value]) => this.storage.set(key, value));
    } catch {
      // Ignore errors
    }
  }

  async multiRemove(keys: string[]): Promise<void> {
    try {
      keys.forEach(key => this.storage.delete(key));
    } catch {
      // Ignore errors
    }
  }
}

export default new WebAsyncStorage();
