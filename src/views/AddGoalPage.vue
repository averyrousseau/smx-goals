<script setup lang="ts">
import useAPI from '@/utils/useAPI';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel, IonSearchbar, IonButtons, IonBackButton, modalController, IonItem, IonNote } from "@ionic/vue";
import SongDisplay from '@/components/SongDisplay.vue';
import { computed, ref } from 'vue';
import AddGoalModal from '@/components/AddGoalModal.vue';
import type { Song, Chart, Goal } from '@/utils/types';
import { db } from '@/db';
import { showToast } from '@/utils/general-utils';
import { useRouter } from 'vue-router';

const { songs, charts, areSongsLoading, areChartsLoading } = useAPI();
const router = useRouter();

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
    breakpoints: [0, 0.8, 1],
    initialBreakpoint: 0.8,
    componentProps: { song, charts }
  });

  modal.present();

  const { data, role } = await modal.onWillDismiss();
  if (role !== "confirm") return;

  console.log("Modal submitted with data:", data);
  const selectedChart = charts.find(c => c.difficulty_display === data.difficulty);
  if (!selectedChart) {
    console.warn("No valid chart found");
    return;
  }
  
  const newGoal: Omit<Goal, "id"> = {
    folderID: data.folderID,
    chartID: selectedChart.id,
    primary: data.primaryType,
    secondary: data.secondaryType
  };
  
  await db.goals.add(newGoal);
  showToast("Goal added");
  router.push("/");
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
