<script setup lang="ts">
import { showToast } from '@/utils/general-utils';
import useAPI from '@/utils/useAPI';
import { useOption } from '@/utils/useOption';
import { IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonInput, IonItem, IonList, IonSelect, IonSelectOption } from '@ionic/vue';
import { watch } from 'vue';

const username = useOption("username");
const goalAnimationIntensity = useOption("goalAnimationIntensity");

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
          <IonInput :disabled="areScoresLoading" label="SMX username" :value="username" @ionChange="e => username = e.target.value + ''" />
        </IonItem>
        <IonItem>
          <IonSelect label="Goal check animiation" v-model="goalAnimationIntensity" interface="popover">
            <IonSelectOption value="high">Default</IonSelectOption>
            <IonSelectOption value="med">Low intensity</IonSelectOption>
            <IonSelectOption value="off">Off</IonSelectOption>
          </IonSelect>
        </IonItem>
      </IonList>
    </IonContent>
  </IonPage>
</template>

<style scoped>
</style>
