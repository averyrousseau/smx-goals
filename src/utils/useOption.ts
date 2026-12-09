import type { Options } from "./types";
import { useLocalStorage } from "@vueuse/core";

const DEFAULT_OPTION_VALUES: Partial<Options> = {
  goalAnimationIntensity: "high",
  goalSortOrder: "default"
};

export function useOption<T extends keyof Options>(key: T) {
  return useLocalStorage(key, DEFAULT_OPTION_VALUES[key]);
}
