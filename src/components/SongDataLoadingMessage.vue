<script setup lang="ts">
import useAPI from '@/utils/useAPI';
import { IonNote } from '@ionic/vue';

const { isSongDataLoading, songs, charts } = useAPI();
</script>

<template>
  <IonNote class="ion-padding" v-if="isSongDataLoading">Loading... {{ songs.length }} songs, {{ charts.length }} charts</IonNote>
</template>

<style scoped>
ion-note {
  display: block;
}
</style>
