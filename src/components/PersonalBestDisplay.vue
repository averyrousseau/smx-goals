<script setup lang="ts">
import type { PrimaryGoalType, Score } from '@/utils/types';
import { IonItem, IonLabel, IonNote } from '@ionic/vue';
import StarDisplay from './StarDisplay.vue';
import { computed } from 'vue';
import ClearTypeDisplay from './ClearTypeDisplay.vue';
import LinkToScore from './LinkToScore.vue';

const props = defineProps<{
  score?: Score,
  goalType?: PrimaryGoalType,
  loading?: boolean
}>();

const scoreTimestamp = computed(() => {
  if (!props.score) return "";
  
  // matches SMX app, which doesn't have a comma between date and time
  const dateObj = new Date(props.score.created_at);
  const dateStr = new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(dateObj);
  const timeStr = new Intl.DateTimeFormat("en-US", { timeStyle: "short" }).format(dateObj);
  return dateStr + " " + timeStr;
});
</script>

<template>
  <IonItem>
    <IonLabel v-if="loading">
      <IonNote>Loading...</IonNote>
    </IonLabel>
    <IonLabel v-else-if="score === undefined">Not played yet</IonLabel>
      
    <template v-else>
      <StarDisplay :score slot="start" />
      <IonLabel>
        <h1>
          {{ score.score.toLocaleString("en-US") }}
          <ClearTypeDisplay :score />
        </h1>
        <p>
          <LinkToScore :score>{{ scoreTimestamp }}</LinkToScore>
        </p>
      </IonLabel>
    </template>
  </IonItem>
</template>

<style scoped>
h1 {
  align-items: center;
  display: flex;
  gap: 8px;
}
</style>
