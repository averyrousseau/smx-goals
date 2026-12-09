<script setup lang="ts">
import type { Song, Chart, PrimaryGoalType, StarCount, ClearType, Goal } from '@/utils/types';
import { IonButton, IonButtons, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonList, IonSelect, IonSelectOption, IonTitle, IonToolbar, modalController, IonIcon, IonTextarea } from '@ionic/vue';
import ChartsList from './ChartsList.vue';
import { ref, computed } from 'vue';
import PersonalBestDisplay from './PersonalBestDisplay.vue';
import useAPI from '@/utils/useAPI.ts';
import RefreshScoresButton from './RefreshScoresButton.vue';
import RadioButton from './RadioButton.vue';
import StarDisplay from './StarDisplay.vue';
import ClearTypeDisplay from './ClearTypeDisplay.vue';
import { showToast } from '@/utils/general-utils.ts';
import { addNewFolder, useFolders } from '@/utils/goals.ts';
import { add, close } from "ionicons/icons";

const props = defineProps<{
  song: Song,
  charts: Chart[],
  existingGoal?: Goal
}>();

const chartIDs = computed(() => props.charts.map(c => c.id));
const { useFetchScores } = useAPI();
const { scores, refetchScores, areScoresLoading } = useFetchScores(chartIDs.value);

const oldSelectedChart = computed(() => props.existingGoal ? props.charts.find(c => c.id === props.existingGoal?.chartID) : undefined);
const selectedDifficulty = ref(oldSelectedChart.value?.difficulty_display ?? "basic");
const currentPB = computed(() => scores.value.find(s => s.song.id === props.song.id && s.chart.difficulty_display === selectedDifficulty.value));

const selectedPrimaryType = ref<PrimaryGoalType>(props.existingGoal?.primary ?? "stars");
const selectedStarCount = ref<StarCount>((props.existingGoal && props.existingGoal.primary === "stars" && props.existingGoal.secondary) || 1);
const selectedScore = ref((props.existingGoal && props.existingGoal.primary === "score" && props.existingGoal.secondary) || 0);
const selectedClearType = ref<ClearType>((props.existingGoal && props.existingGoal.primary === "cleartype" && props.existingGoal.secondary) || "clear");
const enteredNotes = ref((props.existingGoal && props.existingGoal.notes) || "");
  
const folders = useFolders();
const sortedFolders = computed(() => [...folders.value || []].sort((a, b) => a.name.localeCompare(b.name)));
const selectedFolder = ref(props.existingGoal?.folderID ?? -1);
const selectedFolderName = ref("");
const newFolderMode = ref(false);

async function submit() {
  if (selectedPrimaryType.value === "score" && (Number.isNaN(parseInt(selectedScore.value + "")) || selectedScore.value < 0 || selectedScore.value > 100000)) {
    showToast("Score must be between 0 and 100000");
    return;
  }
  
  if (newFolderMode.value && selectedFolderName.value === "") {
    showToast("Folder name can't be blank");
    return;
  }
  
  let folderID = selectedFolder.value;
  if (newFolderMode.value) {
    const newFolderID = await addNewFolder(selectedFolderName.value);
    folderID = newFolderID;
  }
  
  modalController.dismiss({
    difficulty: selectedDifficulty.value,
    primaryType: selectedPrimaryType.value,
    secondaryType: {
      "stars": parseInt(selectedStarCount.value + ""),
      "score": parseInt(selectedScore.value + ""),
      "cleartype": selectedClearType.value
    }[selectedPrimaryType.value],
    folderID,
    notes: enteredNotes.value
  }, "confirm");
}
</script>

<template>
  <IonHeader>
    <IonToolbar>
      <IonTitle>{{ props.existingGoal ? "Edit" : "New" }} Goal: {{ song.title }}</IonTitle>
      <IonButtons slot="primary">
        <RefreshScoresButton @refresh="refetchScores" :disabled="areScoresLoading" />
      </IonButtons>
    </IonToolbar>
  </IonHeader>
  <IonContent class="ion-padding">
    <ChartsList :buttons="true" :charts v-model="selectedDifficulty" />
    
    <IonList lines="full">
      <IonLabel>Your Best: </IonLabel>
      <PersonalBestDisplay :loading="areScoresLoading" :score="currentPB" />
      
      <IonItem>
        <IonSelect label="Goal Type" interface="popover" v-model="selectedPrimaryType">
          <IonSelectOption value="stars">Stars</IonSelectOption>
          <IonSelectOption value="score">Score</IonSelectOption>
          <IonSelectOption value="cleartype">Clear Type</IonSelectOption>
        </IonSelect>
      </IonItem>
      
      <IonItem v-if="selectedPrimaryType === 'stars'">
        <div class="options-wrapper">
          <RadioButton v-for="n in 7"
            radio-name="stars"
            :radio-value="n + ''"
            v-model="selectedStarCount"
            highlight-size="45px"
          >
            <StarDisplay :stars="n as StarCount" />
          </RadioButton>
        </div>
      </IonItem>
      
      <IonItem v-else-if="selectedPrimaryType === 'score'">
        <IonInput label="Points" v-model="selectedScore" type="number" min="0" max="100000" />
      </IonItem>
      
      <IonItem v-else-if="selectedPrimaryType === 'cleartype'">
        <div class="options-wrapper">
          <RadioButton v-for="type in ['clear', 'fc', 'pfc', 'apc']"
            radio-name="cleartype"
            :radio-value="type"
            v-model="selectedClearType"
            highlight-size="fitted"
            highlight-color="white"
          >
            <ClearTypeDisplay :clear-type="type" />
          </RadioButton>
        </div>
      </IonItem>
      
      <IonItem>
        <template v-if="!newFolderMode">
          <IonSelect v-model="selectedFolder" label="Folder" interface="popover">
            <IonSelectOption :value="-1">(None)</IonSelectOption>
            <IonSelectOption v-for="folder in sortedFolders" :value="folder.id">{{ folder.name }}</IonSelectOption>
          </IonSelect>
          <IonButton slot="end" @click="newFolderMode = true">
            <IonIcon :icon="add" slot="icon-only" />
          </IonButton>
        </template>
        <template v-else>
          <IonInput v-model="selectedFolderName" label="New folder name"/>
          <IonButton slot="end" @click="newFolderMode = false">
            <IonIcon :icon="close" slot="icon-only" />
          </IonButton>
        </template>
      </IonItem>
      
      <IonItem>
        <IonTextarea v-model="enteredNotes" label="Notes" />
      </IonItem>
    </IonList>    
    <IonButton class="ion-margin-top" expand="block" @click="submit">{{ props.existingGoal ? "Update" : "Add" }}</IonButton>
  </IonContent>
</template>

<style scoped>
ion-list {
  padding-top: 0;  
}

ion-item {
  --padding-start: 0;
}

.charts-list {
  padding: 4px;
}

.options-wrapper {
  display: flex;
  justify-content: space-between;
  padding: 12px 8px;
  width: 100%;
  
  ion-thumbnail {
    --size: 35px;
  }
}
</style>
