import { computed, ref } from "vue";
import type { Song } from "./types";
import { useFetchAll } from "./useFetchAll";

// TODO: convert everything to Dexie

// scores contain both song and chart data, but searching across all scores takes WAY too long
// so we just suck it up and grab songs and charts separately to get info on things you haven't scored on

const username = ref("mooglethyst"); // TODO: expose function to update this
// const scoresEndpoint = computed(() => `https://api.smx.573.no/scores?q={%22gamer.username%22:%22${username.value}%22,%22_group_by%22:%22song_chart_id%22}`);

function useFetchSongs() {
  const { items, isLoading, error } = useFetchAll<Song>("https://api.smx.573.no/songs");
  return {
    songs: items,
    areSongsLoading: isLoading,
    songsError: error
  };
}

// const { items: charts, isLoading: areChartsLoading, error: chartsError } = useFetchAll<Chart>("https://api.smx.573.no/charts?q={%22difficulty_display%22:{%22nin%22:[%22edit%22]}}");
// const { items: scores, isLoading: areScoresLoading, error: scoresError } = useFetchAll<Score>(scoresEndpoint);
export default function useAPI() {
  const { songs, areSongsLoading, songsError } = useFetchSongs();
  
  const isLoading = computed(() => areSongsLoading.value);
  const error = computed(() => songsError.value);
  
  return { songs, isLoading, error };
}
