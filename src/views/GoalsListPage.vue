<script setup lang="ts">
import GoalFolderList from "@/components/GoalFolderList.vue";
import RefreshScoresButton from "@/components/RefreshScoresButton.vue";
import SongDataLoadingMessage from "@/components/SongDataLoadingMessage.vue";
import { useFolders } from "@/utils/goals";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel, IonButton, IonButtons, IonIcon, IonFab, IonFabButton, IonNote } from "@ionic/vue";
import { add, settingsOutline } from "ionicons/icons";
import { computed, useTemplateRef } from "vue";

const folders = useFolders();
const sortedFolders = computed(() => [...folders.value || []].sort((a, b) => a.name.localeCompare(b.name)));

const groupedGoalFolders = useTemplateRef("grouped-goal-folder");
const ungroupedGoalFolder = useTemplateRef("ungrouped-goal-folder");

const areScoresLoading = computed(() => {
  const groupedResult = groupedGoalFolders.value?.reduce((result, f) => result || (f?.areScoresLoading ?? false), false);
  return groupedResult || ungroupedGoalFolder.value?.areScoresLoading;
});

function handleRefresh() {
  groupedGoalFolders.value?.forEach(f => f?.refetchScores());
  ungroupedGoalFolder.value?.refetchScores();
}
</script>

<template>
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>StepManiaX Goals</IonTitle>
        <IonButtons slot="primary">
          <RefreshScoresButton @refresh="handleRefresh" :disabled="areScoresLoading" />
          <IonButton router-link="/options">
            <IonIcon slot="icon-only" :icon="settingsOutline" />
          </IonButton>
        </IonButtons>
      </IonToolbar>
    </IonHeader>

    <IonContent>
      <SongDataLoadingMessage />
      <IonList>
        <IonListHeader class="main-header">
          <IonLabel>Song</IonLabel>
          <IonLabel>Goal</IonLabel>
        </IonListHeader>
        <GoalFolderList v-for="folder in sortedFolders" ref="grouped-goal-folder" :folder />
        <GoalFolderList ref="ungrouped-goal-folder" :folder="{ id: -1, name: '(Ungrouped)' }" />
      </IonList>
      <IonFab slot="fixed" vertical="bottom" horizontal="end">
        <IonFabButton router-link="/add-goal">
          <IonIcon :icon="add"></IonIcon>
        </IonFabButton>
      </IonFab>
    </IonContent>
  </IonPage>
</template>

<style scoped>
ion-content {
  --padding-bottom: 70px; /* make room for FAB */
}

.main-header {
  min-height: 30px;
}

.main-header ion-label:last-child {
  padding-right: 16px;
  text-align: right;
}
</style>
