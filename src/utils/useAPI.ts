import { computed, toValue, watch, type MaybeRefOrGetter } from "vue";
import type { Chart, Score, Song } from "./types";
import { useFetchAll } from "./useFetchAll";
import { useOption } from "./useOption";
import { unwrapObjectRef } from "./general-utils";

// scores contain both song and chart data, but searching across all scores takes WAY too long
// so we just suck it up and grab songs and charts separately to get info on things you haven't scored on

const autoUpdateSongData = useOption("autoUpdateSongData");

const {
  items: songs,
  isLoading: areSongsLoading,
  error: songsError,
  refetch: refetchSongs
} = useFetchAll<Song>("https://api.smx.573.no/songs", {
  useCacheTimeout: autoUpdateSongData
});

const {
  items: charts,
  isLoading: areChartsLoading,
  error: chartsError,
  refetch: refetchCharts
} = useFetchAll<Chart>("https://api.smx.573.no/charts?q={%22difficulty_display%22:{%22nin%22:[%22edit%22]}}", {
  useCacheTimeout: autoUpdateSongData
});

const username = useOption("username");

/**
 * Rather than fetching all scores in a big batch, we just load them individually as they
 * become relevant to avoid needing to wait for potentially thousands of scores every time
 * you need to refresh your goals list.
 * 
 * A version of useFetchAll that only retrieves data since the last fetch was attempted, but
 * it didn't work for scores because _group_by applies AFTER filtering by timestamp, meaning
 * you only get PBs for that recent time frame, which might be worse than something older.
 * This caused duplicate scores to sneak in when pulling the latest.
 * 
 * This is the exact use case for the API's _having parameter, but that doesn't seem to work
 * when doing a gt comparison on a timestamp field, potentially due to a bug in the API. (At
 * least at the time of writing.)
 */
function useFetchScores(chartIDs: MaybeRefOrGetter<number[]>) {
  // secret debug option to only load scores with a given comma-separated list of IDs, ignoring username or anything else
  // not very efficient since you wind up loading the same list of scores a bunch of times, but whatever it works
  const debugScores = localStorage.getItem("debugScores");
  
  const endpoint = debugScores ?
    `https://api.smx.573.no/scores?q={"id":{"in":[${debugScores}]}}` :
    computed(() => `https://api.smx.573.no/scores?q={"gamer.username":"${username.value ?? ""}","_group_by":"song_chart_id","song_chart_id":{"in":${JSON.stringify(toValue(chartIDs))}}}`);
  
  const {
    items: scores, 
    isLoading: areScoresLoading,
    error: scoresError,
    refetch: refetchScores
  } = useFetchAll<Score>(endpoint, { useCache: false });
  
  watch(scores, () => {
    console.log("Scores loaded:", unwrapObjectRef(scores));
  });
  
  return { scores, areScoresLoading, scoresError, refetchScores };
}

const isSongDataLoading = computed(() => areSongsLoading.value || areChartsLoading.value);
const songDataError = computed(() => songsError.value || chartsError.value);

export default function useAPI() {  
  return {
    songs, refetchSongs,
    charts, refetchCharts,
    useFetchScores,
    areSongsLoading, areChartsLoading,
    isSongDataLoading, songDataError
  };
}
