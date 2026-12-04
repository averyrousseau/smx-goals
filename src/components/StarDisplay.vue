<script setup lang="ts">
import { getClearType, getStarCount } from '@/utils/score-parsing';
import type { Score } from '@/utils/types';
import { IonThumbnail } from '@ionic/vue';
import { computed } from 'vue';

const props = defineProps<{
  score: Score
}>();

// to cleanly resolve image imports when using dynamic URL
const getImageUrl = (name: string) => {
  return new URL(`../assets/${name}.png`, import.meta.url).href
}

const imgPath = computed(() => {
  const clearType = getClearType(props.score);
  const starCount = getStarCount(props.score);
  if (clearType === "apc") {
    return getImageUrl("apc");
  } else if (clearType !== "fail") {
    return getImageUrl(`pass${starCount}`);
  } else {
    return getImageUrl(`fail${starCount}`);
  }
});
</script>

<template>
  <IonThumbnail>
    <img :src="imgPath" />
  </IonThumbnail>
</template>

<style scoped>
</style>
