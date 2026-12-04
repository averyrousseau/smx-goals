<script setup lang="ts">
import RefreshScoresButton from "@/components/RefreshScoresButton.vue";
import useAPI from "@/utils/useAPI";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel, IonButton, IonButtons, IonIcon, IonFab, IonFabButton, IonToast, toastController, IonNote } from "@ionic/vue";
import { add, settingsOutline } from "ionicons/icons";

const { areScoresLoading, scores } = useAPI();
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
          <IonLabel>Goals</IonLabel>
        </IonListHeader>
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
</style>
