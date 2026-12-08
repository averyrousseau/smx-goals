<script setup lang="ts">
import FolderHeader from "@/components/FolderHeader.vue";
import GoalFolderList from "@/components/GoalFolderList.vue";
import RefreshScoresButton from "@/components/RefreshScoresButton.vue";
import { db } from "@/db";
import { useFolders } from "@/utils/goals";
import useAPI from "@/utils/useAPI";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel, IonButton, IonButtons, IonIcon, IonFab, IonFabButton, IonNote } from "@ionic/vue";
import { add, settingsOutline } from "ionicons/icons";
import { computed } from "vue";

const { areScoresLoading, scores } = useAPI();
const folders = useFolders();

const sortedFolders = computed(() => [...folders.value || []].sort((a, b) => a.name.localeCompare(b.name)));

function deleteLatestScore() {
  db.apiCache.where({ key: "scores" }).modify(scoresEntry => {
    scoresEntry.payload.splice(0, 1);
  });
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
      <IonButton color="danger" @click="deleteLatestScore">Delete latest score</IonButton>
      
      <IonNote class="ion-padding" v-if="areScoresLoading">Loading... {{ scores.length }} scores</IonNote>
      <IonList>
        <IonListHeader class="main-header">
          <IonLabel>Song</IonLabel>
          <IonLabel>Goal</IonLabel>
        </IonListHeader>
        <template v-for="folder in sortedFolders">
          <GoalFolderList :folder />
        </template>
        <GoalFolderList :folder="{ id: -1, name: '(Ungrouped)' }" />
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
