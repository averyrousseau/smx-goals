<script setup lang="ts">
import { useFetchAll } from "@/utils/useFetchAll";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonItem } from "@ionic/vue";

const title = "StepManiaX Goals";
const { items: songs, isLoading, error, fetchAllPages } = useFetchAll();

fetchAllPages("https://api.smx.573.no/songs");
</script>

<template>
  <IonPage>
    <IonHeader :translucent="true">
      <IonToolbar>
        <IonTitle>{{ title }}</IonTitle>
      </IonToolbar>
    </IonHeader>

    <IonContent :fullscreen="true">
      <p v-if="isLoading">Loading... {{ songs.length }}</p>
      <p v-else-if="error">Error loading songs: {{ error }}</p>
      <p v-else>Done! Total songs: {{ songs.length }}</p>
      
      <IonList>
        <IonItem v-for="song in songs">{{ song.title }}</IonItem>
      </IonList>
    </IonContent>
  </IonPage>
</template>

<style scoped>
</style>
