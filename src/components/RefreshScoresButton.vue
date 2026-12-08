<script setup lang="ts">
import { showToast } from '@/utils/general-utils';
import useAPI from '@/utils/useAPI';
import { IonButton, IonIcon } from '@ionic/vue';
import { refresh } from "ionicons/icons";

// TODO: on click, emit event that GoalsListPage can listen to
// then the page calls an exposed method on each folder list that forces a refresh?
// can maybe have useFetchScores expose the refetch method it gets from useFetchAll and just use that?
// not sure about loading state though, might just need to implement abandoning stale requests and let people mash it
function refetchScores() {}
const isLoading = false;

async function refetchScoresAndShowToast() {
  await refetchScores();
  showToast("Scores refreshed");
}
</script>

<template>
  <IonButton fill="clear" @click="refetchScoresAndShowToast" :disabled="isLoading">
    <IonIcon :icon="refresh" slot="icon-only" />
  </IonButton>
</template>

<style scoped>
</style>
