<script setup lang="ts">
import type { Chart, Song } from '@/utils/types';
import { IonItem, IonLabel, IonThumbnail } from '@ionic/vue';
import ChartsList from './ChartsList.vue';

const props = defineProps<{
  song: Song,
  charts: Chart[]
}>();
</script>

<template>
  <IonItem :button="true">
    <IonThumbnail slot="start">
      <img :src="`https://data.stepmaniax.com/${song.cover_thumb}`" />
    </IonThumbnail>
    <IonLabel>
      <h2>{{ song.title }}</h2>
      <ChartsList :charts />
    </IonLabel>
  </IonItem>
</template>

<style scoped>
h2 {
  font-weight: bold;
}
</style>
