<script setup lang="ts">
import { alertController, IonApp, IonProgressBar, IonRouterOutlet } from "@ionic/vue";
import useAPI from "./utils/useAPI";
import { onMounted, watch } from "vue";
import { useOption } from "./utils/useOption";

/**
 * TODO/notes:
 * - optional: JSON export/import of goals
 * - in options menu:
 *   - whether to navigate home after adding a goal or remain on new goal page
 *   - whether star goals should always require passing or strictly check star count regardless of pass/fail (and make the default the former, currently does the latter)
 *   - same as above but for clear type goals (it's technically possible to fail and FC a song at the same time)
 *   - sort options (see below)
 * - basic sort options for goals and folders (rather than fine-grained order control)
 *   - goals: name, difficulty mode (i.e. grouped by level -> ordered by number), difficulty level (purely ordered by number), goal type, your best score
 *   - folders: default, name
 *   - separate option for asc/desc (just need to reverse the array at the end)
 * - test how weird stoplight judgments are sent by the API
 *   - (if scores.smx.com marks it as a FC then it's okay to just match that, people can use a score goal to get something more fine-grained if needed)
 *   - (can you wire up a local storage flag or something that reveals an option for entering a specific score ID, and then all fetches just load that? regardless of username?)
 *   - FC (APC) except for one yellow: https://scores.stepmaniax.com/1240761
 *   - FC with missed lift (held too long): https://scores.stepmaniax.com/5130277
 *   - FC with missed lift (lifted too early): https://scores.stepmaniax.com/5130306
 *   - 5 star FC that's also a lifebar fail: https://scores.stepmaniax.com/5130414
 * - see if you can make various forms actually submit when hitting the submit key on mobile, or at least clue the browser to make it close the keyboard lol
 * - don't forget to test iOS mode and other browsers
 * - can you make the device title bar show as dark/transparent, maybe...? probably takes a Capacitor integration but maybe there's a meta tag for it?
 * - can you do something about the HBB? maybe just intercept history backs and direct them to clicks on any ion-back-button present? surely Ionic has docs about this
 * - see if you can make PB score sorting stay in place while scores are loading; can you cache the order or something and show the cache if scores are loading?
 * - update the readme to remove the WIP tag and add any further description/notes when you're done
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
