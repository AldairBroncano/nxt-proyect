// frontend/lib/api.ts
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8090";

export async function loginRequest(username: string, password: string) {
  return fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
}

export function getAuthHeaders(): HeadersInit {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  return headers;
}

export function fetchCases() {
  return fetch(`${API_BASE}/cases`, { headers: getAuthHeaders() });
}

export function fetchCase(id: string | number) {
  return fetch(`${API_BASE}/cases/${id}`, { headers: getAuthHeaders() });
}

export function createCase(payload: any) {
  return fetch(`${API_BASE}/cases`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });
}

export function updateCase(id: string | number, payload: any) {
  return fetch(`${API_BASE}/cases/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });
}

export function deleteCase(id: string | number) {
  return fetch(`${API_BASE}/cases/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
}
