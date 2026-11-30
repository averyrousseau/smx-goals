<script setup lang="ts">
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel, IonButton, IonButtons, IonIcon } from "@ionic/vue";

const title = "StepManiaX Goals";
</script>

<template>
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>{{ title }}</IonTitle>
        <IonButtons slot="primary">
          <IonButton router-link="/add-goal" fill="clear">
            + <!-- TODO: ionicon name="add" -->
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
    </IonContent>
  </IonPage>
</template>

<style scoped>
</style>
