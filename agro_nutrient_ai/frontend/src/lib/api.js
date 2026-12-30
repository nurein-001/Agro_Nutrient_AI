const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function api(path, body) {
  const token = localStorage.getItem("token");
  const response = await fetch(API + path, {
    method: body ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && token) {
      localStorage.removeItem("token");
      window.location.assign("/login");
    }
    const detail = data.detail;
    const message = typeof detail === "string"
      ? detail
      : Array.isArray(detail)
        ? detail.map((e) => `${e.loc.at(-1)}: ${e.msg}`).join(", ")
        : `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data;
}