<script setup lang="ts">
import type { Song } from '@/utils/types';
import { IonItem } from '@ionic/vue';

const props = defineProps<{
  song: Song
}>();
</script>

<template>
  <IonItem>{{ props.song.title }}</IonItem>
</template>

<style scoped></style>
