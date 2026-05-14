const TOKEN_KEY = "auth_token_v1";
const REMEMBER_KEY = "auth_remember_v1";

export function getRemember(): boolean {
  const val = localStorage.getItem(REMEMBER_KEY);
  return val === "1";
}

export function setRemember(remember: boolean) {
  localStorage.setItem(REMEMBER_KEY, remember ? "1" : "0");
}

export function getToken(): string | null {
  const remember = getRemember();
  return remember ? localStorage.getItem(TOKEN_KEY) : sessionStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string, remember: boolean) {
  setRemember(remember);
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  if (remember) localStorage.setItem(TOKEN_KEY, token);
  else sessionStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REMEMBER_KEY);
}

