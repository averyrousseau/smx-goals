<script setup lang="ts">
import useAPI from '@/utils/useAPI';
import { watch } from 'vue';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel } from "@ionic/vue";
import SongDisplay from '@/components/SongDisplay.vue';

const {
  songs,
  isLoading, error
} = useAPI();

watch(isLoading, () => {
  if (!isLoading.value) {
    console.log({
      songs: JSON.parse(JSON.stringify(songs.value)),
    });
  }
});
</script>

<template>
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>Add New Goal</IonTitle>
      </IonToolbar>
    </IonHeader>

    <IonContent>
      <p v-if="isLoading">Loading... {{ songs.length }} songs</p>
      <p v-else-if="error">Error loading: {{ error }}</p>
      
      <IonList>
        <IonListHeader>
          <IonLabel>Songs</IonLabel>
        </IonListHeader>
        <SongDisplay v-for="song in songs" :key="song._id" :song />
      </IonList>
    </IonContent>
  </IonPage>
</template>

<style scoped></style>
