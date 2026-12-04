<script setup lang="ts">
import { IonApp, IonProgressBar, IonRouterOutlet } from "@ionic/vue";
import useAPI from "./utils/useAPI";
import { watch } from "vue";

/**
 * TODO/notes:
 * - goals for score (milestone shortcuts + arbitrary value entry), 1-6 stars, any clear, FC, PFC, and APC
 *   - store as fields for main type (score, stars, clear) and subtype (specific level)
 * - if your PB clears the goal, show it as done and give a button to check it off
 *   - maybe with a fancy/satisfying animation? consider using Vue's Transition component/animation API
 * - optional: JSON export/import of goals
 * - optional: ability to add arbitrary notes to goals (with an icon showing a goal has a note on it)
 * - optional: ability to reorder folders and goals within them
 * - when app is first started, if no username is stored then show a dialog to enter it; otherwise load what was entered before
 * - main screen is list of goals by folder
 *   - click to pull up a modal to delete a goal or edit its folder
 *   - let PersonalBestDisplay take an optional primary goal type, and if defined only show that part
 *   - click a folder name to rename or delete it (with a checkbox, off by default, for whether to also delete goals within the folder)
 * - in nav:
 *   - gear button for options
 * - new goal page:
 *   - clicking a song pulls up a modal/drawer to pick a chart, goal, and folder (with ability to add a new folder right there)
 * - in options menu:
 *   - button to manually refresh songs and charts
 *   - SMX username
 *   - whether to navigate home after adding a goal or remain on new goal page
 *   - how long to cache song/chart data and (separately) scores
 */

const { isLoading, error } = useAPI();
watch(error, () => {
  console.error(error);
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
