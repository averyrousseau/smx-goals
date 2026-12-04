<script setup lang="ts">
import type { Song, Chart } from '@/utils/types';
import { IonButton, IonButtons, IonContent, IonHeader, IonLabel, IonTitle, IonToolbar, modalController } from '@ionic/vue';
import ChartsList from './ChartsList.vue';
import { ref, computed } from 'vue';
import PersonalBestDisplay from './PersonalBestDisplay.vue';
import useAPI from '@/utils/useAPI.ts';
import RefreshScoresButton from './RefreshScoresButton.vue';

const props = defineProps<{
  song: Song,
  charts: Chart[]
}>();

const { scores } = useAPI();
const selectedDifficulty = ref("basic");
const currentPB = computed(() => scores.value.find(s => s.song.id === props.song.id && s.chart.difficulty_display === selectedDifficulty.value));

function submit() {
  modalController.dismiss({
    difficulty: selectedDifficulty.value
  }, "confirm");
}
</script>

<template>
  <IonHeader>
    <IonToolbar>
      <IonTitle>New Goal: {{ song.title }}</IonTitle>
      <IonButtons slot="primary">
        <RefreshScoresButton />
      </IonButtons>
    </IonToolbar>
  </IonHeader>
  <IonContent class="ion-padding">
    <ChartsList class="ion-padding" :buttons="true" :charts v-model="selectedDifficulty" />
    
    <IonLabel>Your Best: </IonLabel>
    <PersonalBestDisplay :score="currentPB" />
    
    <!-- TODO: ion-select to pick a primary goal type, then OptionButtons (and/or a text box for arbitrary score) from there -->
    
    <IonButton class="ion-margin-top" expand="block" @click="submit">Add</IonButton>
  </IonContent>
</template>

<style scoped></style>
