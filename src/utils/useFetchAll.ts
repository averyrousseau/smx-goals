import { db } from "@/db";
import { ref, toRef, toValue, watch, watchEffect, type MaybeRefOrGetter } from "vue";
import { unwrapObjectRef } from "./general-utils";
import type { Chart, Score, Song } from "./types";

interface UseFetchAllOptions {
  useCache?: boolean,
  useCacheTimeout?: MaybeRefOrGetter<boolean | undefined>,
  ttl?: number
}

const DEFAULT_FETCH_ALL_OPTIONS: Required<UseFetchAllOptions> = {
  useCache: true,
  useCacheTimeout: true,
  ttl: 12 * 60 * 60 * 1000 // 12 hours
};

export function useFetchAll<T extends Song | Chart | Score>(baseURL: MaybeRefOrGetter<string>, options: UseFetchAllOptions = {}) {
  const dbKey = new URL(toValue(baseURL)).pathname.replace("/", "");
  const items = ref<T[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
    
  const fetchPages = async (baseURL: MaybeRefOrGetter<string>) => {
    // need to do this inside fetchPages + outside try/catch so watchEffect picks up reactive params
    const config = { ...DEFAULT_FETCH_ALL_OPTIONS, ...options };
    const shouldUseTimeout = toValue(config.useCacheTimeout);
    
    isLoading.value = true;
    error.value = null;
    items.value = [];
    let skipCount = 0;
    
    try {
      const cached = config.useCache ? await db.apiCache.get(dbKey) : undefined;
      const now = Date.now();
      const isCacheExpired = !cached || cached.expiresAt < now;
      
      // if fresh cached data is available, or if we're not timing out at all, return it immediately and bail
      if (cached && (!shouldUseTimeout || (config.useCache && !isCacheExpired))) {
        console.log("Returning cached data for:", dbKey);
        items.value = cached.payload as T[];
        return;
      }
      
      if (config.useCache) console.log("Fetching fresh data for:", dbKey);
      const baseURLValue = toValue(baseURL);
      const baseURLNoOptions = baseURLValue.split("?")[0];
      const baseOptions = JSON.parse(new URL(baseURLValue).searchParams.get("q") || "{}");

      // keep fetching pages until there aren't any left
      while (true) {
        const nextOptions = {
          ...baseOptions,
          "_skip": skipCount
        };
      
        const nextURL = baseURLNoOptions + "?q=" + JSON.stringify(nextOptions);
        const res = await fetch(nextURL);
      
        if (!res.ok) {
          throw new Error("HTTP error: " + res.status);
        }
      
        const data = await res.json();
      
        if (data.length === 0) {
          break;
        }
      
        items.value = items.value.concat(data);
        skipCount += 100; // SMX score browser API has a hardcoded page limit of 100 items
      }
      
      // update cache with latest data
      if (config.useCache) {
        await db.apiCache.put({
          key: dbKey,
          payload: unwrapObjectRef(items),
          expiresAt: now + config.ttl
        });
      }
    } catch(e) {
      if (e instanceof Error) {
        error.value = e.message;
      } else {
        error.value = String(e);
      }
      
      // fall back to stale data
      if (config.useCache) {
        const cached = await db.apiCache.get(dbKey);
        if (cached) items.value = cached.payload as T[];
      }
    } finally {
      isLoading.value = false;
    }
  };
  
  const refetch = async () => {
    const config = { ...DEFAULT_FETCH_ALL_OPTIONS, ...options };
    if (config.useCache) await db.apiCache.delete(dbKey);
    return fetchPages(baseURL);
  };
    
  watchEffect(() => fetchPages(baseURL));
  
  return { items, isLoading, error, refetch };
}
