import { ref, watch } from "vue";

export function useLocalStorage(key, defaultValue) {
  const v = localStorage.getItem(key) || defaultValue;
  const data = ref(JSON.parse(v));

  watch(() => data, () => {
    localStorage.setItem(key, JSON.stringify(data.value))

  }, { deep: true })

  return data
}
