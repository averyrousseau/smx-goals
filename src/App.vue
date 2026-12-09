<script setup lang="ts">
import { alertController, IonApp, IonProgressBar, IonRouterOutlet } from "@ionic/vue";
import useAPI from "./utils/useAPI";
import { onMounted, watch } from "vue";
import { db } from "./db";
import { useOption } from "./utils/useOption";

/**
 * TODO/notes:
 * - optional: JSON export/import of goals
 * - ability to add arbitrary notes to goals (with an icon showing a goal has a note on it)
 *   - maybe show icon next to ChartDisplay / difficulty level? make sure it doesn't get cut off on smaller browser widths
 *   - just put the note in the add/edit goal modal as a text input (not a textarea to keep modal size down) and include as a regular string field in the data
 *   - tapping the icon shows your note as an alert or whatever
 * - main screen is list of goals by folder
 *   - also have a button next to your best score that links to the play on scores.smx.com (consider also adding to add/edit goal modal)
 * - in options menu:
 *   - whether to navigate home after adding a goal or remain on new goal page
 *   - whether to show links to PBs on goal list or add/edit goal modal
 *   - whether star goals should always require passing or strictly check star count regardless of pass/fail (and make the default the former, currently does the latter)
 *   - same as above but for clear type goals (it's technically possible to fail and FC a song at the same time)
 *   - sort options (see below)
 * - basic sort options for goals and folders (rather than fine-grained order control)
 *   - goals: name, difficulty mode (i.e. grouped by level -> ordered by number), difficulty level (purely ordered by number), goal type, your best score, creation time (will need to add timestamps to DB)
 *   - folders: name, creation time (will need to add timestamps to DB)
 *   - separate option for asc/desc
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
 * - update the readme to remove the WIP tag and add any further description/notes when you're done
 */

const { isSongDataLoading, songDataError } = useAPI();
watch(songDataError, () => {
  console.error(songDataError);
});

onMounted(async () => {
  const initialOptions = await db.options.get("main");
  
  // set up options for first run
  if (!initialOptions) {
    await db.options.put({
      key: "main",
      options: {}
    });
  }
  
  // prompt to enter SMX username if none is set
  // separate from the above b/c refreshing/leaving the page while prompt is up can cause options to be init'd but not username
  if (!initialOptions || !initialOptions.options.username) {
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
  
    let username = "";
    while (username === "") {
      username = await showPrompt();
    }
  
    const usernameRef = useOption("username");
    usernameRef.value = username;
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
