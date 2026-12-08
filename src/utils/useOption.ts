import { db } from "@/db";
import { useObservable } from "@vueuse/rxjs";
import { liveQuery } from "dexie";
import { from } from "rxjs";
import { computed, type Ref, type WritableComputedRef } from "vue";
import type { Options } from "./types";

const DEFAULT_OPTION_VALUES: Partial<Options> = {
  goalAnimationIntensity: "high"
};

function useOptions(): Ref<Options> {
  return useObservable(
    from(liveQuery(async () => {
      const optionsList = await db.options.get("main");
      if (!optionsList) return {};
      return optionsList.options;
    }))
  )
}

function updateOption<T extends keyof Options>(key: T, value: Options[T]) {
  db.options.update("main", { [`options.${key}`]: value })
}

export function useOption<T extends keyof Options>(key: T): WritableComputedRef<Options[T]> {
  const options = useOptions();
  return computed({
    get: () => options.value?.[key] ?? (DEFAULT_OPTION_VALUES[key] || undefined),
    set: (val) => updateOption(key, val)
  });
}
