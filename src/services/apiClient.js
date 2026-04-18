const BASE_URL = "https://fakestoreapi.com";

async function apiClient(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Network response was not ok");
  }

  return response.json();
}

export default apiClient;
