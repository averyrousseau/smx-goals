<script setup lang="ts">
import GoalDisplay from "@/components/GoalDisplay.vue";
import RefreshScoresButton from "@/components/RefreshScoresButton.vue";
import { useGoals } from "@/utils/goals";
import useAPI from "@/utils/useAPI";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel, IonButton, IonButtons, IonIcon, IonFab, IonFabButton, IonToast, toastController, IonNote } from "@ionic/vue";
import { add, settingsOutline } from "ionicons/icons";

const { areScoresLoading, scores } = useAPI();
const goals = useGoals();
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
        <IonListHeader>
          <IonLabel>Song</IonLabel>
          <IonLabel>Goal</IonLabel>
        </IonListHeader>
        <GoalDisplay v-for="goal in goals" :goal />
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

ion-list-header {
  min-height: 30px;
}

ion-list-header ion-label:last-child {
  padding-right: 16px;
  text-align: right;
}
</style>
