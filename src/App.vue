<script setup lang="ts">
import { IonApp, IonProgressBar, IonRouterOutlet } from "@ionic/vue";
import useAPI from "./utils/useAPI";
import { watch } from "vue";

/**
 * TODO/notes:
 * - goals for score (milestone shortcuts + arbitrary value entry), 1-6 stars, any clear, FC, PFC, and APC
 *   - store as fields for main type (score, stars, clear) and subtype (specific level) using enums for stuff besides point values
 * - if your PB clears the goal, show it as done and give a button to check it off
 *   - maybe with a fancy/satisfying animation? consider using Vue's Transition component/animation API
 * - ability to create, edit, and reorder folders to organize goals similar to GhostStep
 * - optional: JSON export/import of goals
 * - optional: ability to add arbitrary notes to goals (with an icon showing a goal has a note on it)
 * - main screen is list of goals by folder
 *   - click to pull up a modal to delete a goal or edit its folder
 *   - long press to toggle reorder handles to drag goals within the same folder
 *   - make a component that takes a score and goal main type, and shows your PB of that type (remember to take failing star grades into account)
 * - in nav:
 *   - gear button for options
 *   - manual refresh button for scores
 * - new goal page:
 *   - clicking a song pulls up a modal/drawer to pick a chart, goal, and folder (with ability to add a new folder right there)
 *   - maybe just show your PB in all main types at the top, like let the main type in the PB component be optional and it just shows everything
 * - in options menu:
 *   - button to manually refresh songs and charts
 *   - reordering/renaming folders
 *   - SMX username
 *   - whether to navigate home after adding a goal or remain on new goal page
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
  z-index: 1;
}
</style>
