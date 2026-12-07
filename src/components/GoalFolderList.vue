<script setup lang="ts">
import { useGoals } from '@/utils/goals';
import GoalDisplay from './GoalDisplay.vue';

const props = defineProps<{
  folderId: number
}>();

const goals = useGoals();
function getGoalsInFolder(folderID: number) {
  return goals.value?.filter(g => g.folderID === folderID);
}
</script>

<template>
  <TransitionGroup name="list">
    <GoalDisplay v-for="goal in getGoalsInFolder(props.folderId)" :goal :key="goal.id" />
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
    filter: blur(2px);
  }
  
  100% {
    opacity: 0;
    transform: scale(0.9);
    filter: blur(16px);
  }
}

.completed.list-leave-to {
  animation: vaporize 0.8s ease-out forwards;
}
</style>
