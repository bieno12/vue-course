import { ref, watch } from "vue";

export function useLocalStorage(key, defaultValue) {

  const v = localStorage.getItem(key) != null ? JSON.parse(localStorage.getItem(key)) : defaultValue;
  const data = ref(v);

  watch(data, () => {
    localStorage.setItem(key, JSON.stringify(data.value))

  }, { deep: true, immediate: true })

  return data
}
