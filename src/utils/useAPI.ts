import { computed, ref } from "vue";
import type { Chart, Score, Song } from "./types";
import { useFetchAll } from "./useFetchAll";
import { useOption } from "./useOption";

// scores contain both song and chart data, but searching across all scores takes WAY too long
// so we just suck it up and grab songs and charts separately to get info on things you haven't scored on

const {
  items: songs,
  isLoading: areSongsLoading,
  error: songsError,
  refetch: refetchSongs,
  reset: resetSongs
} = useFetchAll<Song>("https://api.smx.573.no/songs?q={%22_sort_by%22:%22created_at%22}");

const {
  items: charts,
  isLoading: areChartsLoading,
  error: chartsError,
  refetch: refetchCharts,
  reset: resetCharts
} = useFetchAll<Chart>("https://api.smx.573.no/charts?q={%22difficulty_display%22:{%22nin%22:[%22edit%22]},%22_sort_by%22:%22created_at%22}");

const username = useOption("username");
const scoresEndpoint = computed(() => `https://api.smx.573.no/scores?q={%22gamer.username%22:%22${username.value ?? ""}%22,%22_group_by%22:%22song_chart_id%22,%22_sort_by%22:%22created_at%22}`);
const {
  items: scores,
  isLoading: areScoresLoading,
  error: scoresError,
  refetch: refetchScores,
  reset: resetScores
} = useFetchAll<Score>(scoresEndpoint, 0); // always fetch fresh scores

const isLoading = computed(() => areSongsLoading.value || areChartsLoading.value || areScoresLoading.value);
const error = computed(() => songsError.value || chartsError.value || scoresError.value);

export default function useAPI() {  
  return {
    songs, refetchSongs, resetSongs,
    charts, refetchCharts, resetCharts,
    scores, refetchScores, resetScores,
    areSongsLoading, areChartsLoading, areScoresLoading,
    isLoading, error
  };
}
