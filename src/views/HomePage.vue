<script setup lang="ts">
import SongDisplay from "@/components/SongDisplay.vue";
import useAPI from "@/utils/useAPI";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel, IonButton } from "@ionic/vue";
import { watch } from "vue";

const title = "StepManiaX Goals";

const {
  songs, refetchSongs,
  isLoading, error
} = useAPI();

watch(isLoading, () => {
  if (!isLoading.value) {
    console.log({
      songs: JSON.parse(JSON.stringify(songs.value)),
      // charts: JSON.parse(JSON.stringify(charts.value)),
      // scores: JSON.parse(JSON.stringify(scores.value))
    });
  }
});
</script>

<template>
  <IonPage>
    <IonHeader :translucent="true">
      <IonToolbar>
        <IonTitle>{{ title }}</IonTitle>
      </IonToolbar>
    </IonHeader>

    <IonContent :fullscreen="true">      
      <p v-if="isLoading">Loading... {{ songs.length }} songs</p>
      <p v-else-if="error">Error loading: {{ error }}</p>
      <p v-else>
        Done! {{ songs.length }} songs
        <IonButton @click="refetchSongs">Refresh</IonButton>
      </p>
      
      <IonList>
        <IonListHeader>
          <IonLabel>Songs</IonLabel>
        </IonListHeader>
        <SongDisplay v-for="song in songs" :key="song._id" :song />
      </IonList>
    </IonContent>
  </IonPage>
</template>

<style scoped>
</style>
