<script setup lang="ts">
import useAPI from '@/utils/useAPI';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonListHeader, IonLabel } from "@ionic/vue";
import SongDisplay from '@/components/SongDisplay.vue';

const { songs, charts } = useAPI();
</script>

<template>
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>Add New Goal</IonTitle>
      </IonToolbar>
    </IonHeader>

    <IonContent>      
      <IonList>
        <SongDisplay v-for="song in songs" :key="song.id" :song :charts="charts.filter(c => c.song_id === song.id)" />
      </IonList>
    </IonContent>
  </IonPage>
</template>

<style scoped></style>
