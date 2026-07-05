// ============================================================
// 📦 LRU Cache — in-memory cache with TTL + dedup
// ============================================================

interface CacheEntry<T> {
  data: T;
  expiry: number;
}

interface PendingRequest<T> {
  promise: Promise<T>;
  subscribers: number;
}

export class LRUCache<T> {
  private cache = new Map<string, CacheEntry<T>>();
  private pending = new Map<string, PendingRequest<T>>();
  private maxSize: number;
  private ttlMs: number;

  constructor(maxSize = 200, ttlMs = 60 * 60 * 1000) {
    this.maxSize = maxSize;
    this.ttlMs = ttlMs;
  }

  /** Get cached value, or compute + cache if missing/expired */
  async getOrCompute(
    key: string,
    compute: () => Promise<T>,
    ttlOverride?: number
  ): Promise<T> {
    // 1. Check valid cache
    const cached = this.cache.get(key);
    if (cached && Date.now() < cached.expiry) {
      return cached.data;
    }

    // Delete stale entry
    if (cached) this.cache.delete(key);

    // 2. Dedup: if same key already being computed, reuse promise
    const pending = this.pending.get(key);
    if (pending) {
      pending.subscribers++;
      return pending.promise;
    }

    // 3. Compute fresh
    const promise = compute()
      .then(data => {
        this.set(key, data, ttlOverride);
        this.pending.delete(key);
        return data;
      })
      .catch(err => {
        this.pending.delete(key);
        throw err;
      });

    this.pending.set(key, { promise, subscribers: 1 });
    return promise;
  }

  set(key: string, data: T, ttlOverride?: number): void {
    // Evict oldest if at capacity
    if (this.cache.size >= this.maxSize) {
      const oldest = this.cache.keys().next().value;
      if (oldest) this.cache.delete(oldest);
    }

    this.cache.set(key, {
      data,
      expiry: Date.now() + (ttlOverride ?? this.ttlMs),
    });
  }

  get(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (Date.now() >= entry.expiry) {
      this.cache.delete(key);
      return null;
    }
    return entry.data;
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
    this.pending.clear();
  }

  get size(): number {
    return this.cache.size;
  }
}

// Singleton caches
export const analysisCache = new LRUCache<string>(200, 60 * 60 * 1000); // 1h TTL for match analysis
export const matchDataCache = new LRUCache<any>(50, 30 * 1000); // 30s TTL for live scores
