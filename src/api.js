export const apiBaseUrl =
  import.meta.env.VITE_LARAVEL_API_URL ||
  `http://${window.location.hostname}:8000`;

export async function fetchWithCsrf(path, options = {}) {
  const csrfResponse = await fetch(`${apiBaseUrl}/sanctum/csrf-cookie`, {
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

  return fetch(`${apiBaseUrl}${path}`, {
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
