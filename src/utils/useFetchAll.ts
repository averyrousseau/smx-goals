import { ref } from "vue";

export function useFetchAll(baseURL: string) {
  const items = ref<any[]>([]); // TODO: type
  const isLoading = ref(false);
  const error = ref<string | null>(null);
    
  const fetchPages = async (baseURL: string) => {
    isLoading.value = true;
    error.value = null;
    items.value = [];
    let skipCount = 0;
    const baseURLNoOptions = baseURL.split("?")[0];
    const baseOptions = JSON.parse(new URL(baseURL).searchParams.get("q") || "{}");
    
    try {
      while (true) {
        const nextOptions = {
          ...baseOptions,
          "_skip": skipCount
        };
      
        const nextURL = baseURLNoOptions + "?q=" + JSON.stringify(nextOptions);
        const res = await fetch(nextURL);
      
        if (!res.ok) {
          throw new Error("HTTP error: " + res.status);
        }
      
        const data = await res.json();
      
        if (data.length === 0) {
          break;
        }
      
        items.value = items.value.concat(data);
        skipCount += 100;
      }
    } catch(e) {
      if (e instanceof Error) {
        error.value = e.message;
      } else {
        error.value = String(e);
      }
    } finally {
      isLoading.value = false;
    }
  };
  
  const fetchAllPages = () => fetchPages(baseURL);
  
  return { items, isLoading, error, fetchAllPages };
}
