<script setup lang="ts">
import { useFetchAll } from "@/utils/useFetchAll";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonItem, IonListHeader, IonLabel, IonInput } from "@ionic/vue";
import { computed, ref, watch } from "vue";

const title = "StepManiaX Goals";
const username = ref("mooglethyst");

const scoresEndpoint = computed(() => `https://api.smx.573.no/scores?q={%22gamer.username%22:%22${username.value}%22,%22_group_by%22:%22song_chart_id%22}`)

const { items: songs, isLoading: areSongsLoading, error: songsError } = useFetchAll("https://api.smx.573.no/songs");
const { items: charts, isLoading: areChartsLoading, error: chartsError } = useFetchAll("https://api.smx.573.no/charts?q={%22difficulty_display%22:{%22nin%22:[%22edit%22]}}");
const { items: scores, isLoading: areScoresLoading, error: scoresError } = useFetchAll(scoresEndpoint);

const isLoading = computed(() => areSongsLoading.value || areChartsLoading.value || areScoresLoading.value);
const error = computed(() => songsError.value || chartsError.value || scoresError.value);

watch(isLoading, () => {
  if (!isLoading.value) {
    console.log({
      songs: JSON.parse(JSON.stringify(songs.value)),
      charts: JSON.parse(JSON.stringify(charts.value)),
      scores: JSON.parse(JSON.stringify(scores.value))
    });
  }
});
</script>

<template>
  <IonPage>
    <IonHeader :translucent="true">
      <IonToolbar>
        <IonTitle>{{ title }}</IonTitle>
      </IonToolbar>
    </IonHeader>

    <IonContent :fullscreen="true">
      <!-- ion-input doesn't support v-model.lazy -->
      <IonInput label="Username" :value="username" @ionChange="e => username = e.target.value + ''"></IonInput>
      
      <p v-if="isLoading">Loading... {{ songs.length }} songs, {{ charts.length }} charts, {{ scores.length }} scores</p>
      <p v-else-if="error">Error loading: {{ error }}</p>
      <p v-else>Done! {{ songs.length }} songs, {{ charts.length }} charts, {{ scores.length }} scores</p>
      
      <IonList>
        <IonListHeader>
          <IonLabel>Songs</IonLabel>
        </IonListHeader>
        <IonItem v-for="song in songs" :key="song._id">{{ song.title }}</IonItem>
      </IonList>
      
      <IonList>
        <IonListHeader>
          <IonLabel>Scores</IonLabel>
        </IonListHeader>
        <IonItem v-for="score in scores" :key="score._id">{{ score.song.title + " " + score.chart.difficulty_display }}</IonItem>
      </IonList>
    </IonContent>
  </IonPage>
</template>

<style scoped>
</style>
