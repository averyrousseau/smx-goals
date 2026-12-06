import { db } from "@/db";
import { useObservable } from "@vueuse/rxjs";
import { liveQuery } from "dexie";
import { from } from "rxjs";
import type { Folder, Goal } from "./types";

export function useGoals() {
  return useObservable<(Goal & { id: number })[]>(
    from(liveQuery(() => db.goals.toArray()))
  );
}

export function useFolders() {
  return useObservable<Folder[]>(
    from(liveQuery(() => db.folders.toArray()))
  );
}
