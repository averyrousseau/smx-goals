<script setup lang="ts">
import type { Goal, Score } from '@/utils/types';
import useAPI from '@/utils/useAPI';
import { actionSheetController, IonItem, IonLabel, IonIcon, alertController } from '@ionic/vue';
import SongThumbnail from './SongThumbnail.vue';
import ChartDisplay from './ChartDisplay.vue';
import StarDisplay from './StarDisplay.vue';
import ClearTypeDisplay from './ClearTypeDisplay.vue';
import { computed, watch } from 'vue';
import { deleteGoal, showAddOrEditGoalModal } from '@/utils/goals.ts';
import { isGoalMet } from '@/utils/score-parsing.ts';
import { document } from "ionicons/icons";
import { useOption } from '@/utils/useOption.ts';

const props = defineProps<{
  goal: Goal,
  score?: Score,
  loading?: boolean
}>();

const { charts, songs } = useAPI();

// scores contain chart and song data, but we won't have that if the chart hasn't been played yet
const chart = computed(() => charts.value.find(c => c.id === props.goal.chartID));
const song = computed(() => songs.value.find(s => s.id === chart.value?.song_id));

const requireClearForStarGoals = useOption("requireClearForStarGoals");

// cache the most recent score stored so we can use it to avoid completed state always flashing to false
let lastKnownScore: Score | undefined;
watch(() => props.score, (newValue) => {
  if (newValue !== undefined) {
    lastKnownScore = props.score;
  }
}, { immediate: true });

// we don't want to use the cached score if username has changed since, since it's not even ours
const username = useOption("username");
const lastKnownScoreToUse = computed(() => {
  if (lastKnownScore?.gamer.username.toLowerCase() !== username.value.toLowerCase()) return props.score;
  return lastKnownScore;
});

// always mark as incomplete if score is undefined, UNLESS we're loading since then we fall back to cached score
// otherwise all goals in folder flash to incomplete whenever one is checked off and scores refresh
const isCompleted = computed(() => (props.loading || props.score) && isGoalMet(props.goal, props.score || lastKnownScoreToUse.value, requireClearForStarGoals.value));

const popupHeader = computed(() => {
  const diffDisplay = chart.value?.difficulty_display;
  return `${song.value?.title} | ${diffDisplay?.charAt(0).toUpperCase()}${diffDisplay?.slice(1)} ${chart.value?.difficulty}`;
});

async function showActionSheet() {
  const actionSheet = await actionSheetController.create({
    header: `Goal: ${popupHeader.value}`,
    buttons: [
      {
        text: "Delete",
        role: "destructive",
        data: { action: "delete" }
      },
      {
        text: "Edit",
        data: { action: "edit" }
      },
      {
        text: "Cancel",
        role: "cancel",
        data: { action: "cancel" }
      }
    ]
  });
  
  actionSheet.present();
  const { data } = await actionSheet.onDidDismiss();
  
  if (data?.action === "delete") {
    deleteGoal(props.goal.id);
  } else if (data?.action === "edit") {
    if (!song.value) {
      console.warn("No song found while trying to edit goal");
      return;
    }
    
    showAddOrEditGoalModal(song.value, charts.value.filter(c => c.song_id === song.value?.id), props.goal);
  }
}

function markCompleted() {
  deleteGoal(props.goal.id);
}

async function showNotesPopup() {
  const alert = await alertController.create({
    header: `Notes`,
    subHeader: popupHeader.value,
    message: props.goal.notes,
    buttons: ["OK"]
  });
  
  alert.present();
}
</script>

<template>
  <IonItem v-if="chart && song" :button="true" @click="() => isCompleted ? markCompleted() : showActionSheet()" :class="{ completed: isCompleted }">
    <div slot="start" class="song-thumb">
      <SongThumbnail :song slot="start" />
    </div>
    <IonLabel>
      <h2>
        <span class="song-title">{{ song.title }}</span>
        <ChartDisplay :chart />
        <IonIcon v-if="!!props.goal.notes" @click.stop="showNotesPopup" :icon="document" class="notes-icon" />
      </h2>
      <p class="best-score">
        Best:
        <template v-if="loading">Loading...</template>
        <template v-else-if="score === undefined">Not played yet</template>
        <template v-else>
          {{ score.score.toLocaleString("en-US") }}
          <StarDisplay v-if="goal.primary === 'stars'" :score />
          <ClearTypeDisplay v-else-if="goal.primary === 'cleartype'" :score />
        </template>
      </p>
    </IonLabel>
    <div slot="end" class="goal-secondary">
      <StarDisplay v-if="goal.primary === 'stars'" :stars="goal.secondary" />
      <h1 v-else-if="goal.primary === 'score'">{{ goal.secondary.toLocaleString("en-US") }}</h1>
      <ClearTypeDisplay v-else :clear-type="goal.secondary" />
    </div>
    <img class="completed-check" v-if="isCompleted" src="@/assets/check.png" />
  </IonItem>
</template>

<style scoped>
h2 {
  align-items: center;
  display: flex;
  gap: 8px;
  
  .song-title, p {
    font-weight: bold;
  }
  
  p {
    margin: 0;
  }
  
  ion-button {
    margin: 0;
  }
}

.song-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.notes-icon {
  flex-shrink: 0;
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
  align-items: center;
  display: flex;
  
  ion-thumbnail {
    --size: 55px;
  }
  
  ion-badge {
    font-size: 115%;
    margin-right: 4px;
  }
  
  h1 {
    font-size: 1.5rem;
    margin: 0;
  }
}

.completed {
  position: relative;
  
  ion-thumbnail, ion-label, .goal-secondary {
    opacity: 0.6;
  }
  
  .song-title, .song-title + p {
    text-decoration: line-through;
  }
}

.completed-check {
  transform-origin: left top;
  z-index: 1;
  
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  
  height: 80%;
}
</style>
