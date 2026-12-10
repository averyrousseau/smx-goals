<script setup lang="ts">
import type { Score } from '@/utils/types';
import { computed } from 'vue';

const props = defineProps<{
  score: Score
}>();

const href = computed(() => `https://scores.stepmaniax.com/${props.score.id}`);
</script>

<template>
  <a target="_blank" rel="noreferrer" :href>
    <slot />
  </a>
</template>

<style scoped>
a {
  color: inherit;
}
</style>
