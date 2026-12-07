<script setup lang="ts">
import GoalDisplay from "@/components/GoalDisplay.vue";
import RefreshScoresButton from "@/components/RefreshScoresButton.vue";
import { useFolders, useGoals } from "@/utils/goals";
import useAPI from "@/utils/useAPI";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel, IonButton, IonButtons, IonIcon, IonFab, IonFabButton, IonNote } from "@ionic/vue";
import { add, settingsOutline, folderOutline } from "ionicons/icons";
import { computed } from "vue";

const { areScoresLoading, scores } = useAPI();
const goals = useGoals();
const folders = useFolders();

const sortedFolders = computed(() => [...folders.value || []].sort((a, b) => a.name.localeCompare(b.name)));
function getGoalsInFolder(folderID: number) {
  return goals.value?.filter(g => g.folderID === folderID);
}
</script>

<template>
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>StepManiaX Goals</IonTitle>
        <IonButtons slot="primary">
          <RefreshScoresButton />
          <IonButton router-link="/options">
            <IonIcon slot="icon-only" :icon="settingsOutline" />
          </IonButton>
        </IonButtons>
      </IonToolbar>
    </IonHeader>

    <IonContent>
      <IonNote class="ion-padding" v-if="areScoresLoading">Loading... {{ scores.length }} scores</IonNote>
      <IonList>
        <IonListHeader class="main-header">
          <IonLabel>Song</IonLabel>
          <IonLabel>Goal</IonLabel>
        </IonListHeader>
        <template v-for="folder in sortedFolders">
          <IonListHeader class="folder-header">
            <IonLabel>
              <IonIcon :icon="folderOutline" />
              {{ folder.name }}
            </IonLabel>
          </IonListHeader>
          <GoalDisplay v-for="goal in getGoalsInFolder(folder.id)" :goal />
        </template>
        <IonListHeader>
          <IonLabel>(Ungrouped)</IonLabel>
        </IonListHeader>
        <GoalDisplay v-for="goal in getGoalsInFolder(-1)" :goal />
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

.folder-header ion-label {
  align-items: center;
  display: flex;
  gap: 8px;
}
</style>
