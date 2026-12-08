<script setup lang="ts">
import { IonButton, IonIcon } from '@ionic/vue';
import { refresh } from "ionicons/icons";

// TODO
const isLoading = false;

/**
 * This component doesn't refresh scores on its own. Parent components should
 * listen for the refresh event and call refetchScores() from useFetchScores().
 */
const emit = defineEmits<{
  (e: "refresh"): void
}>();
</script>

<template>
  <IonButton fill="clear" @click="emit('refresh')" :disabled="isLoading">
    <IonIcon :icon="refresh" slot="icon-only" />
  </IonButton>
</template>

<style scoped>
</style>
