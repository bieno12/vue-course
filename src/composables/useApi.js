import { ref } from "vue";

export function useApi(baseUrl) {

  const loading = ref(false);

  const data = ref(null);

  const error = ref(null);


  async function getAll() {
    loading.value = true;
    data.value = null;
    error.value = null;

    try {
      const response = await fetch(`${baseUrl}`);

      if (!response.ok) {
        const message = `Http Error: ${response.status} - ${response.body}`;
        throw new Error(message);
      }
      const json = await response.json();
      data.value = json;
    } catch (err) {
      error.value = err;
    } finally {
      loading.value = false;
    }
  }

  async function getOne(id) {
    loading.value = true;
    data.value = null;
    error.value = null;

    try {
      const response = await fetch(`${baseUrl}/${id}`);

      if (!response.ok) {
        const message = `Http Error: ${response.status} - ${response.body}`;
        throw new Error(message);
      }
      const json = await response.json();
      data.value = json;
    } catch (err) {
      error.value = err;
    } finally {
      loading.value = false;
    }
  }
  async function update(id, obj) {
    loading.value = true;
    data.value = null;
    error.value = null;

    try {
      const response = await fetch(`${baseUrl}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(obj)
      });

      if (!response.ok) {
        const message = `Http Error: ${response.status} - ${response.body}`;
        throw new Error(message);
      }
      const json = await response.json();
      data.value = json;
    } catch (err) {
      error.value = err;
    } finally {
      loading.value = false;
    }
  }
  return {
    loading,
    data,
    error,
    getOne,
    getAll,
    update
  }
}
