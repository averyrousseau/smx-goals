import { db } from "@/db";
import { useObservable } from "@vueuse/rxjs";
import { liveQuery } from "dexie";
import { from } from "rxjs";
import type { Chart, Folder, Goal, Song } from "./types";
import { alertController, modalController } from "@ionic/vue";
import AddOrEditGoalModal from "@/components/AddOrEditGoalModal.vue";
import { showToast } from "./general-utils";
import router from "@/router";

export function useGoals() {
  return useObservable<(Goal & { id: number })[]>(
    from(liveQuery(() => db.goals.toArray()))
  );
}

export async function showAddOrEditGoalModal(song: Song, charts: Chart[], existingGoal?: Goal) { 
  const modal = await modalController.create({
    component: AddOrEditGoalModal,
    breakpoints: [0, 0.8, 1],
    initialBreakpoint: 0.8,
    componentProps: { song, charts, existingGoal }
  });

  modal.present();

  const { data, role } = await modal.onWillDismiss();
  if (role !== "confirm") return;

  console.log("Add/edit goal modal submitted with data:", data);
  const selectedChart = charts.find(c => c.difficulty_display === data.difficulty);
  if (!selectedChart) {
    console.warn("Invalid chart sent from modal");
    return;
  }
  
  const goalParams = {
    folderID: data.folderID,
    chartID: selectedChart.id,
    primary: data.primaryType,
    secondary: data.secondaryType,
    notes: data.notes
  };
  
  if (existingGoal) {
    await db.goals.update(existingGoal.id, goalParams);
    showToast("Goal updated");
  } else {
    await db.goals.add(goalParams);
    showToast("Goal added");
    router.push("/"); 
  }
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
  // if there aren't any goals in the folder, skip the prompt for whether to delete them too
  const goalsInFolder = await db.goals.where({ folderID }).toArray();
  if (goalsInFolder.length === 0) {
    db.folders.delete(folderID);
    return;
  }
  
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
