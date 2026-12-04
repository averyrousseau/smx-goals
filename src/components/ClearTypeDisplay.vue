<script setup lang="ts">
import { getClearType } from '@/utils/score-parsing';
import type { Score } from '@/utils/types';
import { IonBadge } from '@ionic/vue';
import { computed } from 'vue';

const props = defineProps<{
  score: Score
}>();

const clearType = computed(() => getClearType(props.score));
const color = computed(() => ({
  "apc": "#8e0ff1",
  "pfc": "#edd26c",
  "fc": "#2cfc22",
  "clear": "#18affc",
  "fail": ""
}[clearType.value]))
</script>

<template>
  <IonBadge v-if="clearType !== 'fail'">{{ clearType.toUpperCase() }}</IonBadge>
</template>

<style scoped>
ion-badge {
  --background: v-bind(color);
  --color: black;
}
</style>
