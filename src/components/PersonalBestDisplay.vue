<script setup lang="ts">
import type { PrimaryGoalType, Score } from '@/utils/types';
import { IonNote } from '@ionic/vue';

const props = defineProps<{
  score?: Score,
  goalType?: PrimaryGoalType
}>();
</script>

<template>
  <div class="personal-best">
    <template v-if="score === undefined">
      <IonNote class="ion-margin-bottom">Not played yet</IonNote>
    </template>
    <template v-else>
      <!-- TODO: show timestamp? (created_at field) -->
      <p>{{ score.score.toLocaleString("en-US") }}</p>
    </template>
  </div>
</template>

<style scoped>
.personal-best {
  align-items: center;
  display: flex;
  justify-content: space-between;
}
</style>
