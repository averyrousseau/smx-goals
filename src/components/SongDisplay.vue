<script setup lang="ts">
import type { Chart, Song } from '@/utils/types';
import { IonItem, IonLabel } from '@ionic/vue';
import ChartsList from './ChartsList.vue';
import SongThumbnail from './SongThumbnail.vue';

const props = defineProps<{
  song: Song,
  charts: Chart[]
}>();
</script>

<template>
  <IonItem :button="true">
    <SongThumbnail :song slot="start" />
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
