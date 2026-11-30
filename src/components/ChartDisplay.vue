<script setup lang="ts">
import type { Chart } from '@/utils/types';

const props = defineProps<{
  chart: Chart
}>();
</script>

<template>
  <p :class="chart.difficulty_display.replace('+', '')">{{ chart.difficulty }}</p>
</template>

<style scoped>
p {
  font-size: 90%;
}

.basic {
  color: #61ff00;
}

.easy {
  color: #fcc108;
}

.hard {
  color: #ec1f06;
}

.wild {
  color: #8e0ff1;
}

.dual {
  color: #18affc;
}

.full {
  color: #0afcb4; 
}
</style>
