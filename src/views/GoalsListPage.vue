<script setup lang="ts">
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel, IonButton, IonButtons, IonIcon } from "@ionic/vue";
import { add } from "ionicons/icons";

const title = "StepManiaX Goals";
</script>

<template>
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>{{ title }}</IonTitle>
        <IonButtons slot="primary">
          <IonButton router-link="/add-goal" fill="clear">
            <IonIcon :icon="add"></IonIcon>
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
