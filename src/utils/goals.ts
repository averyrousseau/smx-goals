import { db } from "@/db";
import { useObservable } from "@vueuse/rxjs";
import { liveQuery } from "dexie";
import { from } from "rxjs";
import type { Folder, Goal } from "./types";
import { alertController } from "@ionic/vue";

export function useGoals() {
  return useObservable<(Goal & { id: number })[]>(
    from(liveQuery(() => db.goals.toArray()))
  );
}

export function deleteGoal(goalID: number) {
  db.goals.delete(goalID);
}

export function useFolders() {
  return useObservable<Folder[]>(
    from(liveQuery(() => db.folders.toArray()))
  );
}

export async function addNewFolder(name: string) {
  const id = await db.folders.add({ name });
  return id;
}

export function updateFolderName(folderID: number, newName: string) {
  db.folders.update(folderID, { name: newName });
}

export async function deleteFolderAndMaybeGoals(folderID: number) {
  const alert = await alertController.create({
    header: "Also delete goals in this folder?",
    message: "This cannot be undone.",
    buttons: [
      {
        text: "No, only delete folder"
      },
      {
        text: "Yes, also delete goals",
        role: "destructive"
      },
      {
        text: "Cancel",
        role: "cancel"
      }
    ]
  });
  
  alert.present();
  const { role } = await alert.onDidDismiss();
  if (role === "cancel") return;
  
  db.folders.delete(folderID);
  if (role === "destructive") {
    db.goals.where({ folderID }).delete();
  } else {
    db.goals.where({ folderID }).modify({ folderID: -1 });
  }
}
