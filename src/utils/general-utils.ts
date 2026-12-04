import { toastController } from "@ionic/vue";

export async function showToast(message: string, duration: number = 2000) {
  const toast = await toastController.create({
    message: message,
    duration: duration,
    position: "bottom"
  });

  toast.present();
}
