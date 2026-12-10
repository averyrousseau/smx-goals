import type { Options } from "./types";
import { useLocalStorage } from "@vueuse/core";

const DEFAULT_OPTION_VALUES: Required<Options> = {
  username: "",
  goalAnimationIntensity: "high",
  goalSortOrder: "default",
  goalSortDirection: "asc",
  folderSortOrder: "default",
  folderSortDirection: "asc",
  autoUpdateSongData: true,
  requireClearForStarGoals: true
};

export function useOption<T extends keyof Options>(key: T) {
  return useLocalStorage(key, DEFAULT_OPTION_VALUES[key]);
}
