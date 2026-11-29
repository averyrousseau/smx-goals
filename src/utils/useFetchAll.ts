import { db } from "@/db";
import { ref, toValue, watchEffect, type MaybeRefOrGetter } from "vue";

// TODO: implement caching
// take a key as a top level param, and have fetchPages check for and return the cached data if available
// expose a function that wipes the cache and manually calls fetchPages again

export function useFetchAll<T>(baseURL: MaybeRefOrGetter<string>) {
  const dbKey = new URL(toValue(baseURL)).pathname.replace("/", "");
  const items = ref<T[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
    
  const fetchPages = async (baseURL: MaybeRefOrGetter<string>) => {
    const baseURLValue = toValue(baseURL);
    isLoading.value = true;
    error.value = null;
    items.value = [];
    let skipCount = 0;
    const baseURLNoOptions = baseURLValue.split("?")[0];
    const baseOptions = JSON.parse(new URL(baseURLValue).searchParams.get("q") || "{}");
    
    try {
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
        skipCount += 100;
      }
      
      await db.apiCache.put({
        key: dbKey,
        payload: JSON.parse(JSON.stringify(items.value)),
        expiresAt: Date.now() // TODO
      });
    } catch(e) {
      if (e instanceof Error) {
        error.value = e.message;
      } else {
        error.value = String(e);
      }
    } finally {
      isLoading.value = false;
    }
  };
  
  const refetch = () => {
    // TODO: wipe cache first
    fetchPages(baseURL);
  };
    
  watchEffect(() => fetchPages(baseURL));
  
  return { items, isLoading, error, refetch };
}
