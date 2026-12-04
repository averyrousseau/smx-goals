<script setup lang="ts">
import RefreshScoresButton from "@/components/RefreshScoresButton.vue";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel, IonButton, IonButtons, IonIcon, IonFab, IonFabButton, IonToast, toastController } from "@ionic/vue";
import { add, settingsOutline } from "ionicons/icons";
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
