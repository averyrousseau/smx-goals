<script setup lang="ts">
import type { PrimaryGoalType, Score } from '@/utils/types';
import useAPI from '@/utils/useAPI';
import { IonNote } from '@ionic/vue';

const props = defineProps<{
  score?: Score,
  goalType?: PrimaryGoalType
}>();

const { isLoading } = useAPI();
</script>

<template>
  <div class="personal-best">
    <IonNote class="ion-margin-bottom" v-if="isLoading">Loading...</IonNote>
    <IonNote class="ion-margin-bottom" v-else-if="score === undefined">Not played yet</IonNote>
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
