// Simple in-memory cache with versioning support
interface CacheEntry {
  data: any;
  version: string;
  timestamp: number;
}

class ResourceCache {
  private cache: Map<string, CacheEntry> = new Map();
  private ttl: number = 1000 * 60 * 60; // 1 hour default

  set(key: string, data: any, version: string): void {
    this.cache.set(key, {
      data,
      version,
      timestamp: Date.now(),
    });
  }

  get(key: string, version?: string): any | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    // Check if version matches (if specified)
    if (version && entry.version !== version) {
      return null;
    }

    // Check if expired
    if (Date.now() - entry.timestamp > this.ttl) {
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  invalidate(key?: string): void {
    if (key) {
      this.cache.delete(key);
    } else {
      this.cache.clear();
    }
  }

  invalidateByVersion(version: string): void {
    Array.from(this.cache.entries()).forEach(([key, entry]) => {
      if (entry.version === version) {
        this.cache.delete(key);
      }
    });
  }

  getVersion(key: string): string | null {
    const entry = this.cache.get(key);
    return entry ? entry.version : null;
  }
}

export const resourceCache = new ResourceCache();
