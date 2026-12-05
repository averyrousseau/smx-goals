<script setup lang="ts">
import type { Song } from '@/utils/types';
import { IonThumbnail } from '@ionic/vue';

const props = defineProps<{
  song: Song
}>();
</script>

<template>
  <IonThumbnail>
    <img :src="`https://data.stepmaniax.com/${song.cover_thumb}`" />
  </IonThumbnail>
</template>

<style scoped>
</style>
