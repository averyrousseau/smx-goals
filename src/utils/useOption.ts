import { db } from "@/db";
import { useObservable } from "@vueuse/rxjs";
import { liveQuery } from "dexie";
import { from } from "rxjs";
import { computed, type Ref } from "vue";

function useOptions(): Ref<{ [key: string]: any }> {
  return useObservable(
    from(liveQuery(async () => {
      const optionsList = await db.options.get("main");
      if (!optionsList) return {};
      return optionsList.options;
    }))
  )
}

function updateOption(key: string, value: any) {
  db.options.update("main", { [`options.${key}`]: value })
}

export function useOption(key: string) {
  const options = useOptions();
  return computed({
    get: () => options.value?.[key] ?? undefined,
    set: (val) => updateOption(key, val)
  });
}
