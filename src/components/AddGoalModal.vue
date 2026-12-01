<script setup lang="ts">
import type { Song, Chart } from '@/utils/types';
import { IonButton, IonContent, IonHeader, IonLabel, IonTitle, IonToolbar, modalController } from '@ionic/vue';
import ChartsList from './ChartsList.vue';
import { ref } from 'vue';

const props = defineProps<{
  song: Song,
  charts: Chart[]
}>();

const selectedChart = ref("basic");

function submit() {
  modalController.dismiss({
    selectedChart: selectedChart.value
  }, "confirm");
}
</script>

<template>
  <IonHeader>
    <IonToolbar>
      <IonTitle>New Goal: {{ song.title }}</IonTitle>
    </IonToolbar>
  </IonHeader>
  <IonContent class="ion-padding">
    <ChartsList class="ion-padding" :buttons="true" :charts v-model="selectedChart" />
    
    <IonButton expand="block" @click="submit">Add</IonButton>
  </IonContent>
</template>

<style scoped></style>
