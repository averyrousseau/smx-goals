import { db } from "@/db";
import { useObservable } from "@vueuse/rxjs";
import { liveQuery } from "dexie";
import { from } from "rxjs";
import type { Chart, Folder, Goal, PrimaryGoalType, Score, Song } from "./types";
import { alertController, modalController } from "@ionic/vue";
import AddOrEditGoalModal from "@/components/AddOrEditGoalModal.vue";
import { showToast } from "./general-utils";
import router from "@/router";
import { computed, type Ref } from "vue";
import { useOption } from "./useOption";
import useAPI from "./useAPI";
import { SORTED_CLEAR_TYPES, SORTED_DIFS } from "./score-parsing";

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

const SORTED_GOAL_TYPES: PrimaryGoalType[] = ["stars", "score", "cleartype"];

export function sortGoals(goals: Ref<Goal[]>, scores: Ref<Score[]>) {
  const goalSortOrder = useOption("goalSortOrder");
  const goalSortDirection = useOption("goalSortDirection");
  
  const { charts, songs } = useAPI();
  const chartIDsInGoals = computed(() => goals.value.map(g => g.chartID));
  const chartsInGoals = computed(() => charts.value.filter(c => chartIDsInGoals.value.includes(c.id)));
  const songsInGoals = computed(() => chartsInGoals.value.map(c => songs.value.find(s => s.id === c.song_id)));
  
  const getChartFromGoal = (goal: Goal) => {
    return chartsInGoals.value.find(c => c.id === goal.chartID);
  };
  
  const getSongFromGoal = (goal: Goal) => {
    const chart = getChartFromGoal(goal);
    return songsInGoals.value.find(s => s?.id === chart?.song_id);
  };
  
  const getScoreFromGoal = (goal: Goal) => {
    return scores.value.find(s => s.song_chart_id === goal.chartID);
  };
  
  return computed(() => {
    let result = goals.value;
    
    if (goalSortOrder.value === "default") {
      return result; // don't change order
    }
    
    if (goalSortOrder.value === "name") {
      result = [...goals.value].sort((a, b) => {
        const [songA, songB] = [getSongFromGoal(a), getSongFromGoal(b)];
        if (!songA || !songB) return 0;
        return songA.title.localeCompare(songB.title);
      });
    } else if (goalSortOrder.value === "diffmode") {
      result = [...goals.value].sort((a, b) => {
        const [chartA, chartB] = [getChartFromGoal(a), getChartFromGoal(b)];
        if (!chartA || !chartB) return 0;
        if (chartA.difficulty_display === chartB.difficulty_display) {
          return chartA.difficulty - chartB.difficulty;
        } else {
          return SORTED_DIFS.indexOf(chartA.difficulty_display) - SORTED_DIFS.indexOf(chartB.difficulty_display);
        }
      });
    } else if (goalSortOrder.value === "difflevel") {
      result = [...goals.value].sort((a, b) => {
        const [chartA, chartB] = [getChartFromGoal(a), getChartFromGoal(b)];
        if (!chartA || !chartB) return 0;
        if (chartA.difficulty === chartB.difficulty) {
          return SORTED_DIFS.indexOf(chartA.difficulty_display) - SORTED_DIFS.indexOf(chartB.difficulty_display);
        } else {
          return chartA.difficulty - chartB.difficulty;
        }
      });
    } else if (goalSortOrder.value === "goaltype") {
      result = [...goals.value].sort((a, b) => {
        if (a.primary === b.primary) {
          return (a.primary === "cleartype" && b.primary === "cleartype") ?
            SORTED_CLEAR_TYPES.indexOf(a.secondary) - SORTED_CLEAR_TYPES.indexOf(b.secondary) :
            (a.secondary as number) - (b.secondary as number);
        } else {
          return SORTED_GOAL_TYPES.indexOf(a.primary) - SORTED_GOAL_TYPES.indexOf(b.primary);
        }
      });
    } else if (goalSortOrder.value === "bestscore") {
      result = [...goals.value].sort((a, b) => {
        const [scoreA, scoreB] = [getScoreFromGoal(a), getScoreFromGoal(b)];
        return (scoreA?.score || 0) - (scoreB?.score || 0);
      });
    }
    
    if (goalSortDirection.value === "asc") {
      return result;
    } else {
      return result.reverse();
    }
  });
}

export function useFolders() {
  return useObservable<Folder[]>(
    from(liveQuery(() => db.folders.toArray()))
  );
}

export function useSortedFolders() {
  const folders = useFolders();
  const folderSortOrder = useOption("folderSortOrder");
  const folderSortDirection = useOption("folderSortDirection");
  return computed(() => {
    const result = folderSortOrder.value === "default" ? [...folders.value || []] : [...folders.value || []].sort((a, b) => a.name.localeCompare(b.name));
    return folderSortDirection.value === "asc" ? result : result.reverse();
  });
}

export async function addNewFolder(name: string) {
  const id = await db.folders.add({ name, collapsed: false });
  return id;
}

export function updateFolderName(folderID: number, newName: string) {
  db.folders.update(folderID, { name: newName });
}

export function updateFolderState(folderID: number, newState: boolean) {
  db.folders.update(folderID, { collapsed: newState });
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

export async function showBackupAlert(goals: Goal[], folders: Folder[]) {  
  const data = { goals, folders };
  
  const alert = await alertController.create({
    header: "Goals backup",
    message: "Copy the JSON below.",
    inputs: [
      {
        type: "textarea",
        value: JSON.stringify(data),
        attributes: {
          readonly: true
        }
      }
    ],
    buttons: ["OK"]
  });
  
  alert.present();
}

export async function showRestoreAlert() {
  const alert = await alertController.create({
    header: "Goals restore",
    message: "Paste the JSON copied from the backup option. WARNING: This will overwrite your current goals/folders and cannot be undone.",
    inputs: [
      {
        type: "textarea",
        name: "json"
      }
    ],
    buttons: [
      {
        text: "Cancel",
        role: "cancel"
      },
      {
        text: "Submit",
        role: "destructive"
      }
    ]
  });
  
  alert.present();
  const { data, role } = await alert.onDidDismiss();
  
  if (role === "destructive") {
    try {
      const { goals, folders } = JSON.parse(data.values?.json);
      await db.transaction("rw", db.goals, db.folders, async () => {
        await db.goals.clear();
        await db.goals.bulkAdd(goals);
        await db.folders.clear();
        await db.folders.bulkAdd(folders);
      });
      
      showToast("Goals restored");
    } catch(e) {
      console.log(e);
      showToast("Invalid JSON submitted");
    }
  }
}
