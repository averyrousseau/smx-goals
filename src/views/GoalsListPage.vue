<script setup lang="ts">
import useAPI from "@/utils/useAPI";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel, IonButton, IonButtons, IonIcon, IonFab, IonFabButton, IonToast, toastController } from "@ionic/vue";
import { add, refresh } from "ionicons/icons";

const { refetchScores, isLoading } = useAPI();

async function refetchScoresAndShowToast() {
  await refetchScores();
  const toast = await toastController.create({
    message: "Scores refreshed",
    duration: 2000,
    position: "bottom"
  });
  
  toast.present();
}
</script>

<template>
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>StepManiaX Goals</IonTitle>
        <IonButtons slot="primary">
          <IonButton fill="clear" @click="refetchScoresAndShowToast" :disabled="isLoading">
            <IonIcon :icon="refresh" slot="icon-only" />
          </IonButton>
        </IonButtons>
      </IonToolbar>
    </IonHeader>

    <IonContent>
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
