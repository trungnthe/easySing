const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

export async function createSession() {
  const response = await fetch(`${API_URL}/sessions`, {
    method: "POST",
  });
  if (!response.ok) throw new Error("Failed to create session");
  return response.json();
}

export async function getSession(sessionId: string) {
  const response = await fetch(`${API_URL}/sessions/${sessionId}`);
  if (!response.ok) throw new Error("Failed to fetch session");
  return response.json();
}

export async function updatePreferences(sessionId: string, preferences: any) {
  const response = await fetch(`${API_URL}/preferences/${sessionId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(preferences),
  });
  if (!response.ok) throw new Error("Failed to update preferences");
  return response.json();
}
