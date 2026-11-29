import { Dexie, type EntityTable } from "dexie";

interface APICacheEntry {
  key: string,
  payload: any[],
  expiresAt: number
}

export const db = new Dexie("SMXGoalsDB") as Dexie & {
  apiCache: EntityTable<APICacheEntry, "key">
};

// all API results go under apiCache table since we don't need to update individual records
// TODO: add separate table for goals since it doesn't need caching
db.version(1).stores({
  apiCache: "key, expiresAt"
});
