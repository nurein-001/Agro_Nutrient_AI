import { api } from "./api.js";

export async function logout() {
  try {
    await api("/api/auth/logout", {});
  } catch {
    // still log out on this device
  }
  localStorage.removeItem("token");
  window.location.assign("/");
}
