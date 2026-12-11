<script setup lang="ts">
import { alertController, IonApp, IonProgressBar, IonRouterOutlet } from "@ionic/vue";
import useAPI from "./utils/useAPI";
import { onMounted, watch } from "vue";
import { useOption } from "./utils/useOption";

/**
 * TODO/notes:
 * - don't forget to test iOS mode and other browsers
 * - can you make the device title bar show as dark/transparent, maybe...? probably takes a Capacitor integration but maybe there's a meta tag for it?
 * - can you do something about the HBB? maybe just intercept history backs and direct them to clicks on any ion-back-button present? surely Ionic has docs about this
 * - see if you can make PB score sorting stay in place while scores are loading; can you cache the order or something and show the cache if scores are loading?
 * - at least cap the width on larger screens so it's not totally unusable on a tablet or something lol
 * - see if you can fix other scores in the folder flashing to non-complete while checking something off, and other things that might cause scores to reload
 *   - can the goal display cache its last known completed state or something and fall back to that while the score is loading? (don't need to cache the whole score, loading message is fine)
 * 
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
        buttons: ["Submit"],
        backdropDismiss: false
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
