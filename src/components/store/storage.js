const STORAGE_KEY = "approval_processes_v1";
const LAST_CREATED_KEY = "approval_last_created";

export function getStoredProcesses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function setStoredProcesses(processes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(processes));
}

export function seedIfEmpty(seed) {
  const existing = getStoredProcesses();
  if (!existing || existing.length === 0) {
    setStoredProcesses(seed);
  }
}

export function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function setLastCreatedProcessId(id) {
  localStorage.setItem(LAST_CREATED_KEY, id || "");
}

export function getLastCreatedProcessId() {
  return localStorage.getItem(LAST_CREATED_KEY) || "";
}
