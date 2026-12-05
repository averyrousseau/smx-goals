import { db } from "@/db";
import { toastController } from "@ionic/vue";
import { from, useObservable } from "@vueuse/rxjs";
import { liveQuery } from "dexie";
import type { Goal } from "./types";

export function useGoals() {
  return useObservable<(Goal & { id: number })[]>(
    from(liveQuery(() => db.goals.toArray()))
  )
}

export async function showToast(message: string, duration: number = 2000) {
  const toast = await toastController.create({
    message: message,
    duration: duration,
    position: "bottom"
  });

  toast.present();
}
