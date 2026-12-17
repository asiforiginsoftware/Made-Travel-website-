const configuredApiUrl = import.meta.env.VITE_LARAVEL_API_URL?.trim();

export const apiBaseUrl = (
  configuredApiUrl ||
  (import.meta.env.DEV
    ? `http://${window.location.hostname}:8000`
    : window.location.origin)
).replace(/\/+$/, "");

export async function fetchApi(url, options) {
  try {
    return await fetch(url, options);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        `Could not reach the Laravel API at ${apiBaseUrl}. Run npm run dev from the project root to start the local API, or check VITE_LARAVEL_API_URL.`,
        { cause: error }
      );
    }

    throw error;
  }
}

export async function fetchWithCsrf(path, options = {}) {
  const csrfResponse = await fetchApi(`${apiBaseUrl}/sanctum/csrf-cookie`, {
    credentials: "include",
  });

  if (!csrfResponse.ok) {
    throw new Error("Could not connect to the authentication service.");
  }

  const xsrfCookie = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith("XSRF-TOKEN="));

  if (!xsrfCookie) {
    throw new Error("Could not start a secure authentication session.");
  }

  return fetchApi(`${apiBaseUrl}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...options.headers,
      "X-XSRF-TOKEN": decodeURIComponent(xsrfCookie.split("=")[1]),
    },
  });
}
