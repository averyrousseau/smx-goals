<script setup lang="ts">
import useAPI from '@/utils/useAPI';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel, IonSearchbar, IonButtons, IonBackButton, modalController, IonItem, IonNote } from "@ionic/vue";
import SongDisplay from '@/components/SongDisplay.vue';
import { computed, ref } from 'vue';
import AddGoalModal from '@/components/AddGoalModal.vue';
import type { Song, Chart } from '@/utils/types';

const { songs, charts, areSongsLoading, areChartsLoading } = useAPI();

const searchTerm = ref("");
const filteredSongs = computed(() => {
  if (searchTerm.value === "") {
    return songs.value.slice(0, 50);
  } else {
    return songs.value.filter(s => s.title.toLowerCase().includes(searchTerm.value.toLowerCase()))
  }
});

async function openModal(song: Song, charts: Chart[]) {
  const modal = await modalController.create({
    component: AddGoalModal,
    breakpoints: [0, 0.6, 0.8, 1],
    initialBreakpoint: 0.6,
    componentProps: { song, charts }
  });

  modal.present();

  const { data, role } = await modal.onWillDismiss();

  if (role === 'confirm') {
    console.log(data);
    
    // TODO: show a little alert that the goal was added, and navigate back to homepage
  }
}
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
          @click="() => openModal(song, charts.filter(c => c.song_id === song.id))"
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
