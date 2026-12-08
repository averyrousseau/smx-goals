import { db } from "@/db";
import { isRef, ref, toRef, toValue, watch, watchEffect, type MaybeRefOrGetter } from "vue";

const DEFAULT_TTL = 12 * 60 * 60 * 1000; // 12 hours
export function useFetchAll<T extends { created_at: string }>(baseURL: MaybeRefOrGetter<string>, ttl: number = DEFAULT_TTL) {
  const dbKey = new URL(toValue(baseURL)).pathname.replace("/", "");
  const items = ref<T[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
    
  const fetchPages = async (baseURL: MaybeRefOrGetter<string>) => {
    isLoading.value = true;
    error.value = null;
    let skipCount = 0;
        
    try {
      const cached = await db.apiCache.get(dbKey);
      
      // start with cached/old data to add onto as needed
      if (cached) {
        items.value = cached.payload;
      } else {
        items.value = [];
      }
      
      // if cache is still fresh, bail without checking for new data
      const now = Date.now();
      const isCacheExpired = !cached || cached.expiresAt < now;
      if (cached && !isCacheExpired) {
        console.log("Returning just cached data for:", dbKey);
        return;
      }
      
      console.log("Fetching fresh data for:", dbKey);
      const baseURLValue = toValue(baseURL);
      const baseURLNoOptions = baseURLValue.split("?")[0];
      const baseOptions = JSON.parse(new URL(baseURLValue).searchParams.get("q") || "{}");
      
      // if there are items already, only fetch newer stuff
      /**
       * this doesn't seem to actually work; using Pilot's scores, deleting a few, and refetching starts pulling in
       * extra stuff in addition to what was deleted. I THINK it's because group_by gets applied after the created_at
       * filter, so the extra scores are non-PBs that would've gotten filtered out if group_by was applied to everything
       * from the start
       * 
       * reading the docs, it seems like this is the use case for _having, but for some reason hitting the endpoint
       * manually using the timestamp copied from the third score down or whatever is yielding no results?
       * https://api.smx.573.no/scores?q={"gamer.username":"pilot","_group_by":"song_chart_id","_sort_by":"created_at","_having":{"created_at":{"gt":"2026-12-05T04:39:42Z"}}}
       * ^ timestamp from this: https://scores.stepmaniax.com/5127442
       * query should yield at least this, which is more recent: https://scores.stepmaniax.com/5127502 (timestamp: 2026-12-07T19:09:24Z)
       * 
       * ... yeah that's what's happening. probably shouldn't even use this logic on songs/charts since it just complicates
       * things for little gain lol. backup strat is to only pull individual scores as they're needed -- when creating a new
       * goal (scores for all charts, on modal present), and then when refresh is hit (only pulling scores for created goals).
       * can at least just grab them fresh every time that way since it would be very fast, no caching needed
       * 
       * consider bumping the song/chart TTL up and adding an option for it after all, since wiping the cache would only be
       * needed for content updates
       * 
       * (seems like the _having logic might just be busted in the API btw. works for other fields, might just be timestamps)
       */
      if (items.value.length > 0) {
        const latestTimestamp = items.value[0]?.created_at;
        if (latestTimestamp) {
          baseOptions.created_at = { "gt": latestTimestamp };
        }
      }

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
      await db.apiCache.put({
        key: dbKey,
        payload: JSON.parse(JSON.stringify(items.value)),
        expiresAt: now + ttl
      });
    } catch(e) {
      if (e instanceof Error) {
        error.value = e.message;
      } else {
        error.value = String(e);
      }
      
      // fall back to stale data
      const cached = await db.apiCache.get(dbKey);
      if (cached) items.value = cached.payload;
    } finally {
      isLoading.value = false;
    }
  };
  
  const refetch = async () => {
    return fetchPages(baseURL);
  };
  
  const reset = async () => {
    await db.apiCache.delete(dbKey);
    return fetchPages(baseURL);
  };
    
  if (isRef(baseURL) || typeof baseURL === "function") {
    // probably getting scores; need to skip first fetch when username hasn't loaded yet
    // (should probably actually fix this some time so useFetchAll doesn't have to worry about that)
    watch(baseURL, () => {
      fetchPages(baseURL);
    }, { once: true });
  } else {
    fetchPages(baseURL);
  }
  
  return { items, isLoading, error, refetch, reset };
}
