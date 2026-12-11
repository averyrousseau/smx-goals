<script setup lang="ts">
import { alertController, IonApp, IonProgressBar, IonRouterOutlet } from "@ionic/vue";
import useAPI from "./utils/useAPI";
import { onMounted, watch } from "vue";
import { useOption } from "./utils/useOption";

/**
 * TODO/notes:
 * - don't forget to test iOS mode and other browsers 
 * - update the readme to remove the WIP tag and add any further description/notes when you're done
 * - also run prettier, add more comments, and do other general cleanup
 */

const { isSongDataLoading, songDataError } = useAPI();
watch(songDataError, () => {
  console.error(songDataError);
});

onMounted(async () => {
  const username = useOption("username");
  
  // prompt to enter SMX username if none is set
  if (!username.value) {
    const showPrompt = async () => {
      const alert = await alertController.create({
        header: "Enter your SMX username",
        message: "You can change this at any time in the options screen.",
        inputs: [{ name: "username" }],
        buttons: [{
          text: "Submit",
          cssClass: "submit-btn"
        }],
        backdropDismiss: false
      });
      
      alert.addEventListener("keypress", (e: KeyboardEvent) => {
        if (e.key === "Enter") {
          const submitBtn = alert.querySelector<HTMLElement>(".submit-btn");
          submitBtn?.click();
        }
      });

      alert.present();
      const { data } = await alert.onWillDismiss();
      return data.values.username;
    }
  
    let entered = "";
    while (entered === "") {
      entered = await showPrompt();
    }
  
    username.value = entered;
  }
});
</script>

<template>
  <IonApp>
    <IonProgressBar v-if="isSongDataLoading" type="indeterminate"></IonProgressBar>
    <IonRouterOutlet></IonRouterOutlet>
  </IonApp>
</template>

<style scoped>
ion-progress-bar {
  --progress-background: white;
  z-index: 1;
}
</style>
