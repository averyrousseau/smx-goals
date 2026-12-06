import { Dexie, type EntityTable } from "dexie";
import type { APICacheEntry, Folder, Goal, OptionsList } from "./utils/types";

export const db = new Dexie("SMXGoalsDB") as Dexie & {
  apiCache: EntityTable<APICacheEntry, "key">,
  goals: EntityTable<Goal & { id: number }, "id">,
  folders: EntityTable<Folder, "id">,
  options: EntityTable<OptionsList, "key">
};

// all API results go under apiCache table since we don't need to update individual records
db.version(5).stores({
  apiCache: "key, expiresAt",
  goals: "++id, folderID, chartID",
  folders: "++id",
  options: "key"
});
