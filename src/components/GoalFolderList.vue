<script setup lang="ts">
import { sortGoals, useGoals } from '@/utils/goals';
import GoalDisplay from './GoalDisplay.vue';
import type { Folder } from '@/utils/types.ts';
import FolderHeader from './FolderHeader.vue';
import { computed } from 'vue';
import { useOption } from '@/utils/useOption.ts';
import useAPI from '@/utils/useAPI.ts';

const props = defineProps<{
  folder: Folder
}>();

const goals = useGoals();
const goalsInFolder = computed(() => goals.value?.filter(g => g.folderID === props.folder.id) || []);

const chartIDs = computed(() => goalsInFolder.value?.map(g => g.chartID) || []);
const { useFetchScores } = useAPI();
const { scores, refetchScores, areScoresLoading } = useFetchScores(chartIDs);

const sortedGoals = computed(() => sortGoals(goalsInFolder, scores));

function getScore(chartID: number) {
  return scores.value.find(s => s.song_chart_id === chartID);
}

defineExpose({ refetchScores, areScoresLoading });

const animationIntensity = useOption("goalAnimationIntensity");
const listName = computed(() => ({
  "high": "list",
  "med": "list-calm",
  "off": "list-off"
}[animationIntensity.value || "high"]));
</script>

<template>
  <!-- don't show header if it's ungrouped goals but there aren't any -->
  <FolderHeader v-if="folder.id !== -1 || (sortedGoals.value && sortedGoals.value.length > 0)" :folder />
  <TransitionGroup :name="listName" v-if="!props.folder.collapsed">
    <GoalDisplay :loading="areScoresLoading" v-for="goal in sortedGoals.value" :goal :score="getScore(goal.chartID)" :key="goal.id" />
  </TransitionGroup>
</template>

<style scoped>
@keyframes vaporize {
  0% {
    opacity: 1;
    transform: scale(1);
    filter: blur(0);
  }

  40% {
    filter: blur(3px);
  }

  100% {
    opacity: 0;
    transform: scale(0.9);
    filter: blur(16px);
  }
}

@keyframes dissolve {
  0% {
    opacity: 1;
  }
  
  100% {
    opacity: 0;
  }
}

@keyframes grow {
  0% {
    scale: 1;
  }
  
  40% {
    scale: 1.8;
  }
  
  100% {
    scale: 2;
  }
}

.completed.list-leave-to {
  animation: vaporize 0.8s ease-out forwards;
}

.completed.list-calm-leave-to {
  animation: dissolve 0.6s ease-out forwards;
}

.completed.list-leave-to :deep(.completed-check) {
  animation: grow 0.8s ease-out forwards;
}
</style>
