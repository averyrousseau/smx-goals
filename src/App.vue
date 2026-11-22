<script setup lang="ts">
import { IonApp, IonRouterOutlet } from "@ionic/vue";

/**
 * TODO/notes:
 * - button to refresh your scores
 *   - just re-pulls your PBs; anything new added would be duplicated across that and unscored charts list, so just make sure to check your PBs first
 *   - put this directly in the nav
 * - separate button to refresh all data
 *   - would pull in any new songs that got added but that you haven't scored on yet
 *   - put this in separate options menu
 * - goals for score (milestone shortcuts + arbitrary value entry), 1-6 stars, any clear, FC, PFC, and APC
 * - if your PB clears the goal, show it as done and give a button to check it off, maybe with a fancy/satisfying animation
 * - ability to create, edit, and reorder folders to organize goals similar to GhostStep
 * - optional: JSON export/import of goals
 * - main screen is list of goals by folder
 *   - click to pull up a modal to delete a goal or edit its folder
 *   - long press to toggle reorder handles to drag goals within the same folder
 * - in nav:
 *   - plus button to add new goal
 *     - navigates to separate page with searchable list of songs and their charts
 *     - clicking a song pulls up a modal/drawer to pick a chart, goal, and folder (with ability to add a new folder right there)
 *   - gear button for options
 *   - refresh button for scores (see above)
 * - in options menu:
 *   - button to refresh all data (see above)
 *   - reordering/renaming folders
 *   - SMX username
 */
</script>

<template>
  <IonApp>
    <IonRouterOutlet></IonRouterOutlet>
  </IonApp>
</template>

<style scoped></style>
