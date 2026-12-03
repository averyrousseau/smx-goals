<script setup lang="ts">
import type { Chart } from '@/utils/types';
import ChartDisplay from './ChartDisplay.vue';
import { computed, ref } from 'vue';
import OptionButton from './OptionButton.vue';

const props = defineProps<{
  charts: Chart[],
  buttons?: boolean
}>();

const SORTED_DIFS = ["basic", "easy", "easy+", "hard", "hard+", "wild", "dual", "dual+", "full", "full+"];
const sortedCharts = computed(() => [...props.charts].sort((a, b) => SORTED_DIFS.indexOf(a.difficulty_display) - SORTED_DIFS.indexOf(b.difficulty_display)));

const selectedChart = defineModel({ default: "basic" });
</script>

<template>
  <div :class="{
    'charts-list': true,
    'buttons': buttons
  }">
    <template v-if="buttons">      
      <OptionButton
        v-for="chart in sortedCharts"
        :radio-name="`charts-${chart.song_id}`"
        :radio-value="chart.difficulty_display"
        v-model="selectedChart"
        highlight-size="30px"
        class="chart-display"
      >
        <ChartDisplay :chart />
      </OptionButton>
    </template>
    <template v-else>
      <ChartDisplay v-for="chart in sortedCharts" :chart class="chart-display" />
    </template>
  </div>
</template>

<style scoped>
.charts-list {
  display: flex;
  flex-wrap: wrap;
  column-gap: 12px;
  justify-content: start;
}

.charts-list.buttons {
  justify-content: space-between;
}

.charts-list:not(.buttons) {
  .chart-display:nth-child(1 of .dual) {
    margin-left: 8px;
  }
}
</style>
