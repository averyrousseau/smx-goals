import { Dexie, type EntityTable } from "dexie";
import type { APICacheEntry, Goal } from "./utils/types";

export const db = new Dexie("SMXGoalsDB") as Dexie & {
  apiCache: EntityTable<APICacheEntry, "key">,
  goals: EntityTable<Goal & { id: number }, "id">
};

// all API results go under apiCache table since we don't need to update individual records
db.version(3).stores({
  apiCache: "key, expiresAt",
  goals: "++id, folderID, chartID"
});
