<script setup lang="ts">
import type { Goal } from '@/utils/types';
import useAPI from '@/utils/useAPI';
import { IonItem, IonLabel } from '@ionic/vue';
import SongThumbnail from './SongThumbnail.vue';
import ChartDisplay from './ChartDisplay.vue';
import StarDisplay from './StarDisplay.vue';
import ClearTypeDisplay from './ClearTypeDisplay.vue';
import { computed } from 'vue';

const props = defineProps<{
  goal: Goal
}>();

const { scores, charts, songs } = useAPI();
const chart = computed(() => charts.value.find(c => c.id === props.goal.chartID));
const song = computed(() => songs.value.find(s => s.id === chart.value?.song_id));
const score = computed(() => scores.value.find(s => s.chart.id === props.goal.chartID));
</script>

<template>
  <IonItem v-if="chart && song" :button="true">
    <SongThumbnail :song slot="start" />
    <IonLabel>
      <h2>
        <span class="song-title">{{ song.title }}</span>
        <ChartDisplay :chart />
      </h2>
      <p class="best-score">
        Best:
        <template v-if="score === undefined">Not played yet</template>
        <StarDisplay v-else-if="goal.primary === 'stars'" :score />
        <template v-else-if="goal.primary === 'score'">{{ score.score.toLocaleString("en-US") }}</template>
        <ClearTypeDisplay v-else-if="goal.primary === 'cleartype'" :score />
      </p>
    </IonLabel>
    <div slot="end" class="goal-secondary">
      <StarDisplay v-if="goal.primary === 'stars'" :stars="goal.secondary" />
      <h1 v-else-if="goal.primary === 'score'">{{ goal.secondary.toLocaleString("en-US") }}</h1>
      <StarDisplay v-else-if="goal.primary === 'cleartype' && goal.secondary === 'apc'" stars="apc" />
      <ClearTypeDisplay v-else :clear-type="goal.secondary" />
    </div>
  </IonItem>
</template>

<style scoped>
h2 {
  align-items: flex-start;
  display: flex;
  font-weight: bold;
  gap: 8px;
}

.song-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.best-score {
  align-items: center;
  display: flex;
  gap: 5px;
  
  ion-thumbnail {
    --size: 25px;
  }
  
  ion-badge {
    font-size: 65%;
  }
}

.goal-secondary {
  ion-thumbnail {
    --size: 55px;
  }
  
  ion-badge {
    font-size: 115%;
  }
}
</style>
