import { toastController } from "@ionic/vue";
import type { Ref } from "vue";

export function unwrapObjectRef(reactive: Ref) {
  return JSON.parse(JSON.stringify(reactive.value));
}

export async function showToast(message: string, duration: number = 2000) {
  const toast = await toastController.create({
    message: message,
    duration: duration,
    position: "bottom"
  });

  toast.present();
}
