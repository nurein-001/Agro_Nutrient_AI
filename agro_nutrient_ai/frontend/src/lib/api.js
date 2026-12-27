const API = "http://localhost:8000";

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
  const data = await response.json();

  if (!response.ok) {
    if (response.status === 401 && token) {
      localStorage.removeItem("token");
      window.location.assign("/login");
    }
    throw new Error(
      typeof data.detail === "string" ? data.detail : data.detail.map((e) => `${e.loc.at(-1)}: ${e.msg}`).join(", ")
    );
  }
  return data;
}