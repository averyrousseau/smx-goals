<script setup lang="ts">
import type { Chart } from '@/utils/types';
import ChartDisplay from './ChartDisplay.vue';
import { computed } from 'vue';

const props = defineProps<{
  charts: Chart[]
}>();

const SORTED_DIFS = ["basic", "easy", "easy+", "hard", "hard+", "wild", "dual", "dual+", "full", "full+"];
const sortedCharts = computed(() => [...props.charts].sort((a, b) => SORTED_DIFS.indexOf(a.difficulty_display) - SORTED_DIFS.indexOf(b.difficulty_display)));
</script>

<template>
  <div class="charts-list">
    <ChartDisplay v-for="chart in sortedCharts" :chart />
  </div>
</template>

<style scoped>
.charts-list {
  display: flex;
  flex-wrap: wrap;
  column-gap: 12px;
  justify-content: start;
  
  p:nth-child(1 of .dual) {
    margin-left: 8px;
  }
}
</style>
