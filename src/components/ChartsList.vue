<script setup lang="ts">
import type { Chart } from '@/utils/types';
import ChartDisplay from './ChartDisplay.vue';
import { computed, ref } from 'vue';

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
      <label v-for="chart in sortedCharts">
        <input type="radio" :name="`charts-${chart.song_id}`" :value="chart.difficulty_display" v-model="selectedChart" />
        <ChartDisplay :chart />
      </label>
    </template>
    <template v-else>
      <ChartDisplay v-for="chart in sortedCharts" :chart />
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
  
  p {
    position: relative;
  }
}

.charts-list:not(.buttons) {
  p:nth-child(1 of .dual) {
    margin-left: 8px;
  }
}

p {
  margin-top: 0;
}

label {
  display: flex;
}

input[type="radio"] {
  appearance: none;
  margin: 0;
}

input[type="radio"]:checked + p {
  font-weight: bold;
}

input[type="radio"]:checked + p:before {
  border-radius: 100px;
  border-style: solid;
  border-width: 2px;
  content: "";

  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: 30px;
  height: 30px;
}
</style>
