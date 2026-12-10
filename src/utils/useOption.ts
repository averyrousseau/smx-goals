import type { Options } from "./types";
import { useLocalStorage } from "@vueuse/core";

// TODO: can you mark the type as Required<> here actually, and put username: "" without breaking the initial load?
const DEFAULT_OPTION_VALUES: Options = {
  goalAnimationIntensity: "high",
  goalSortOrder: "default",
  goalSortDirection: "asc",
  folderSortOrder: "default",
  folderSortDirection: "asc",
  autoUpdateSongData: true
};

export function useOption<T extends keyof Options>(key: T) {
  return useLocalStorage(key, DEFAULT_OPTION_VALUES[key]);
}
