<script setup lang="ts">
import useAPI from '@/utils/useAPI';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonLabel, IonSearchbar, IonButtons, IonBackButton, IonItem, IonNote } from "@ionic/vue";
import SongDisplay from '@/components/SongDisplay.vue';
import { computed, ref } from 'vue';
import { showAddOrEditGoalModal } from '@/utils/goals';

const { songs, charts, areSongsLoading, areChartsLoading } = useAPI();

const searchTerm = ref("");
const filteredSongs = computed(() => {
  if (searchTerm.value === "") {
    return songs.value.slice(0, 50);
  } else {
    return songs.value.filter(s => s.title.toLowerCase().includes(searchTerm.value.toLowerCase()))
  }
});
</script>

<template>
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonButtons slot="start">
          <IonBackButton defaultHref="/"></IonBackButton>
        </IonButtons>
        <IonTitle>Add New Goal</IonTitle>
      </IonToolbar>
      <IonToolbar>
        <IonSearchbar v-model="searchTerm" :debounce="100"></IonSearchbar>
      </IonToolbar>
    </IonHeader>

    <IonContent>
      <IonNote class="ion-padding" v-if="areSongsLoading || areChartsLoading">Loading... {{ songs.length }} songs, {{ charts.length }} charts</IonNote>
      <IonList>
        <SongDisplay
          v-for="song in filteredSongs"
          :key="song.id"
          :song
          :charts="charts.filter(c => c.song_id === song.id)"
          @click="() => showAddOrEditGoalModal(song, charts.filter(c => c.song_id === song.id))"
        />
        <IonItem v-if="searchTerm === ''">
          <IonLabel>
            <IonNote>Search to see more songs!</IonNote>
          </IonLabel>
        </IonItem>
      </IonList>
    </IonContent>
  </IonPage>
</template>

<style scoped></style>
