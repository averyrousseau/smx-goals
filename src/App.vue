<script setup lang="ts">
import { alertController, IonApp, IonProgressBar, IonRouterOutlet } from "@ionic/vue";
import useAPI from "./utils/useAPI";
import { onMounted, watch } from "vue";
import { db } from "./db";
import { useOption } from "./utils/useOption";

/**
 * TODO/notes:
 * - optional: JSON export/import of goals
 * - optional: ability to add arbitrary notes to goals (with an icon showing a goal has a note on it)
 * - only fetch API data since previous fetch (for all three types)
 *   - when fetching, get updated_at timestamp from most recent entry (looks like it's always the first one), then use that as param in request URL
 *   - just append any fetched data rather than wiping and refilling the whole array
 *   - (if no entries yet, just skip the param and fetch everything)
 *   - probably can be done in useFetchAll
 *   - don't forget to completely replace scores when switching usernames
 *   - can probably shorten cache time dramatically once this is implemented
 * - main screen is list of goals by folder
 *   - also have an option to open a link to your current PB, if that's available from the API
 * - in options menu:
 *   - button to manually refresh songs and charts (only pull latest per above)
 *   - separate button to nuke and refetch all stored data (good for if something old is updated or if the DB gets corrupted or something; have a note that goals won't be affected)
 *   - whether to navigate home after adding a goal or remain on new goal page
 *   - sort options (see below)
 * - basic sort options for goals and folders (rather than fine-grained order control)
 *   - charts: name, difficulty (grouped by level), difficulty (purely ordered by number), goal type
 *   - folders: name, creation time (will need to add timestamps to DB)
 * - see if you can make various forms actually submit when hitting the submit key on mobile, or at least clue the browser to make it close the keyboard lol
 * - don't forget to test iOS mode and other browsers
 * - update the readme to remove the WIP tag and add any further description/notes when you're done
 */

const { isLoading, error } = useAPI();
watch(error, () => {
  console.error(error);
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
    const { refetchScores } = useAPI();
    
    watch(usernameRef, () => {
      refetchScores();
    }, { once: true });
    
    usernameRef.value = username;
  }
});
</script>

<template>
  <IonApp>
    <IonProgressBar v-if="isLoading" type="indeterminate"></IonProgressBar>
    <IonRouterOutlet></IonRouterOutlet>
  </IonApp>
</template>

<style scoped>
ion-progress-bar {
  --progress-background: white;
  z-index: 1;
}
</style>
