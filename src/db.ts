import { Dexie, type EntityTable } from "dexie";
import type { APICacheEntry, Folder, Goal } from "./utils/types";

export const db = new Dexie("SMXGoalsDB") as Dexie & {
  apiCache: EntityTable<APICacheEntry, "key">,
  goals: EntityTable<Goal, "id">,
  folders: EntityTable<Folder, "id">,
};

db.version(6).stores({
  apiCache: "key, expiresAt",
  goals: "++id, folderID, chartID",
  folders: "++id",
});
