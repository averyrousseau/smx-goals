import { Dexie, type EntityTable } from "dexie";
import type { APICacheEntry, Folder, Goal, OptionsList } from "./utils/types";

export const db = new Dexie("SMXGoalsDB") as Dexie & {
  apiCache: EntityTable<APICacheEntry, "key">,
  goals: EntityTable<Goal, "id">,
  folders: EntityTable<Folder, "id">,
  options: EntityTable<OptionsList, "key">
};

db.version(5).stores({
  apiCache: "key, expiresAt",
  goals: "++id, folderID, chartID",
  folders: "++id",
  options: "key"
});
