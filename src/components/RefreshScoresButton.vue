<script setup lang="ts">
import { IonButton, IonIcon } from '@ionic/vue';
import { refresh } from "ionicons/icons";

/**
 * This component doesn't refresh scores on its own. Parent components should
 * listen for the refresh event and call refetchScores() from useFetchScores().
 */
const emit = defineEmits<{
  (e: "refresh"): void
}>();
</script>

<template>
  <IonButton fill="clear" @click="emit('refresh')">
    <IonIcon :icon="refresh" slot="icon-only" />
  </IonButton>
</template>

<style scoped>
</style>
