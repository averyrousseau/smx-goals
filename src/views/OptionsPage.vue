<script setup lang="ts">
import { showToast } from '@/utils/general-utils';
import { showBackupAlert, showRestoreAlert, useFolders, useGoals } from '@/utils/goals';
import useAPI from '@/utils/useAPI';
import { useOption } from '@/utils/useOption';
import { IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonInput, IonItem, IonList, IonSelect, IonSelectOption, IonButton, IonToggle, IonLabel, IonIcon } from '@ionic/vue';
import { watch } from 'vue';
import { refresh } from "ionicons/icons";

const username = useOption("username");
const goalAnimationIntensity = useOption("goalAnimationIntensity");
const goalSortOrder = useOption("goalSortOrder");
const goalSortDirection = useOption("goalSortDirection");
const folderSortOrder = useOption("folderSortOrder");
const folderSortDirection = useOption("folderSortDirection");
const autoUpdateSongData = useOption("autoUpdateSongData");
const requireClearForStarGoals = useOption("requireClearForStarGoals");

watch(username, (newUsername, oldUsername) => { 
  if (newUsername === "") {
    showToast("Username cannot be blank");
    setTimeout(() => {
      username.value = oldUsername;
    }, 0);
  } else if (oldUsername !== undefined && oldUsername !== "") {
    showToast("Username updated");
  }
});

const { refetchSongs, refetchCharts, isSongDataLoading } = useAPI();
function refetchSongData() {
  refetchSongs();
  refetchCharts();
}

const goals = useGoals();
const folders = useFolders();
</script>

<template>
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonButtons slot="start">
          <IonBackButton defaultHref="/"></IonBackButton>
        </IonButtons>
        <IonTitle>Options</IonTitle>
      </IonToolbar>
    </IonHeader>

    <IonContent>
      <IonList>
        <IonItem>
          <IonInput label="SMX username" :value="username" @ionChange="e => username = e.target.value + ''" />
        </IonItem>
        
        <IonItem>
          <IonSelect label="Goal sort order" v-model="goalSortOrder" interface="action-sheet">
            <IonSelectOption value="default">Default</IonSelectOption>
            <IonSelectOption value="name">Song name</IonSelectOption>
            <IonSelectOption value="diffmode">Difficulty mode</IonSelectOption>
            <IonSelectOption value="difflevel">Difficulty level</IonSelectOption>
            <IonSelectOption value="goaltype">Goal type</IonSelectOption>
            <IonSelectOption value="bestscore">Your best score</IonSelectOption>
          </IonSelect>
        </IonItem>
        
        <IonItem>
          <IonSelect label="Goal sort direction" v-model="goalSortDirection" interface="action-sheet">
            <IonSelectOption value="asc">Ascending</IonSelectOption>
            <IonSelectOption value="desc">Descending</IonSelectOption>
          </IonSelect>
        </IonItem>
        
        <IonItem>
          <IonSelect label="Folder sort order" v-model="folderSortOrder" interface="action-sheet">
            <IonSelectOption value="default">Default</IonSelectOption>
            <IonSelectOption value="name">Alphabetical</IonSelectOption>
          </IonSelect>
        </IonItem>
        
        <IonItem>
          <IonSelect label="Folder sort direction" v-model="folderSortDirection" interface="action-sheet">
            <IonSelectOption value="asc">Ascending</IonSelectOption>
            <IonSelectOption value="desc">Descending</IonSelectOption>
          </IonSelect>
        </IonItem>
        
        <IonItem>
          <IonSelect label="Goal check animation" v-model="goalAnimationIntensity" interface="action-sheet">
            <IonSelectOption value="high">Default</IonSelectOption>
            <IonSelectOption value="med">Low intensity</IonSelectOption>
            <IonSelectOption value="off">Off</IonSelectOption>
          </IonSelect>
        </IonItem>
        
        <IonItem>
          <IonToggle
            v-model="requireClearForStarGoals"
            helperText="If unchecked, e.g. a 2-star lifebar fail counts as clearing a 1 or 2-star goal."
          >Require clear for star goals</IonToggle>
        </IonItem>
        
        <!-- disabled while loading to prevent duplicate fetches -->
        <IonItem>
          <IonToggle
            :disabled="isSongDataLoading" v-model="autoUpdateSongData"
            helperText="If checked, song data will be refreshed periodically. You can always manually refresh using the button below."
          >
            Auto-update song data
          </IonToggle>
        </IonItem>
        <IonItem>
          <IonLabel>Manually refresh song data</IonLabel>
          <IonButton slot="end" :disabled="isSongDataLoading" @click="refetchSongData">
            <IonIcon :icon="refresh" slot="icon-only" />
          </IonButton>
        </IonItem>
        
        <IonItem>
          <div class="center">
            <IonButton @click="() => showBackupAlert(goals || [], folders || [])">Back up goals</IonButton>
            <IonButton color="danger" @click="showRestoreAlert">Restore goals</IonButton>
          </div>
        </IonItem>
      </IonList>
    </IonContent>
  </IonPage>
</template>

<style scoped>
.center {
  display: flex;
  justify-content: space-around;
  width: 100%;
}
</style>
