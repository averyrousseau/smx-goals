<script setup lang="ts">
import { getClearType, getStarCount } from '@/utils/score-parsing';
import type { Score, StarCount } from '@/utils/types';
import { IonThumbnail } from '@ionic/vue';
import { computed } from 'vue';

const props = defineProps<{
  score?: Score,
  stars?: StarCount | "apc"
}>();

// to cleanly resolve image imports when using dynamic URL
const getImageUrl = (name: string) => {
  return new URL(`../assets/${name}.png`, import.meta.url).href
}

const imgPath = computed(() => {
  if (props.score) {
    const clearType = getClearType(props.score);
    const starCount = getStarCount(props.score);
    if (clearType === "apc") {
      return getImageUrl("apc");
    } else if (clearType !== "fail") {
      return getImageUrl(`pass${starCount}`);
    } else {
      return getImageUrl(`fail${starCount}`);
    }
  } else if (props.stars) {
    return getImageUrl(props.stars === "apc" ? "apc" : `pass${props.stars}`);
  } else {
    console.warn("No score or starCount provided to StarDisplay");
    return "";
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
