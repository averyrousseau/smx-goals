<script setup lang="ts">
import { showToast } from '@/utils/general-utils';
import useAPI from '@/utils/useAPI';
import { useOption } from '@/utils/useOption';
import { IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonInput, IonItem, IonList, IonNote } from '@ionic/vue';
import { watch } from 'vue';

const username = useOption("username");

const { refetchScores, areScoresLoading } = useAPI();
watch(username, (newUsername, oldUsername) => { 
  if (newUsername === "") {
    showToast("Username cannot be blank");
    username.value = oldUsername;
  } else if (oldUsername !== undefined && oldUsername !== "") {
    showToast("Username updated; refreshing scores...");
    refetchScores();
  }
});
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
          <IonInput :disabled="areScoresLoading" label="SMX username" :value="username" @ionChange="e => username = e.target.value" />
        </IonItem>
      </IonList>
    </IonContent>
  </IonPage>
</template>

<style scoped>
</style>
