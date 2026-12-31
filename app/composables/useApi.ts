export function useApi() {
  const config = useRuntimeConfig();
  const baseURL = config.public.apiUrl.replace(/\/+$/, "");

  return $fetch.create({
    baseURL,
  });
}
