<script setup lang="ts">
import useAPI from '@/utils/useAPI';
import { IonButton, IonIcon, toastController } from '@ionic/vue';
import { refresh } from "ionicons/icons";

const { refetchScores, isLoading } = useAPI();

async function refetchScoresAndShowToast() {
  await refetchScores();
  const toast = await toastController.create({
    message: "Scores refreshed",
    duration: 2000,
    position: "bottom"
  });

  toast.present();
}
</script>

<template>
  <IonButton fill="clear" @click="refetchScoresAndShowToast" :disabled="isLoading">
    <IonIcon :icon="refresh" slot="icon-only" />
  </IonButton>
</template>

<style scoped>
</style>
