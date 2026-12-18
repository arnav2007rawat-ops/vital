export type User = {
  id: string;
  firstName: string;
  lastName: string;
  createdAt: number;
};

export type UserData = {
  done: Record<string, number>;
  history: string[];
  reminders: boolean;
};

const ACCOUNTS_KEY = "vital.accounts.v1";
const SESSION_KEY = "vital.session.v1";

function userDataKey(id: string) {
  return `vital.user.${id}.v1`;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked. The app keeps running in memory.
  }
}

export function emptyData(): UserData {
  return { done: {}, history: [], reminders: true };
}

export function loadAccounts(): User[] {
  const list = readJson<User[]>(ACCOUNTS_KEY, []);
  return Array.isArray(list) ? list : [];
}

function saveAccounts(accounts: User[]) {
  writeJson(ACCOUNTS_KEY, accounts);
}

export function loadSessionId(): string | null {
  try {
    return localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function saveSessionId(id: string | null) {
  try {
    if (id) localStorage.setItem(SESSION_KEY, id);
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage can be full or blocked. The session stays in memory.
  }
}

export function normalizeName(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function nameKey(first: string, last: string) {
  return `${normalizeName(first)} ${normalizeName(last)}`.toLowerCase();
}

export function findUserByName(first: string, last: string): User | undefined {
  const key = nameKey(first, last);
  return loadAccounts().find((u) => nameKey(u.firstName, u.lastName) === key);
}

export function signIn(first: string, last: string): User {
  const cleanFirst = normalizeName(first);
  const cleanLast = normalizeName(last);
  const existing = findUserByName(cleanFirst, cleanLast);
  if (existing) return existing;

  const user: User = {
    id: `u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    firstName: cleanFirst,
    lastName: cleanLast,
    createdAt: Date.now(),
  };
  saveAccounts([...loadAccounts(), user]);
  return user;
}

export function loadUserData(id: string): UserData {
  const raw = readJson<Partial<UserData>>(userDataKey(id), {});
  return {
    done: raw.done && typeof raw.done === "object" ? raw.done : {},
    history: Array.isArray(raw.history) ? raw.history : [],
    reminders: typeof raw.reminders === "boolean" ? raw.reminders : true,
  };
}

export function saveUserData(id: string, data: UserData) {
  writeJson(userDataKey(id), data);
}

export function dayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function calcStreak(history: string[]): number {
  const days = new Set(history);
  const cursor = new Date();
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function initials(first: string, last: string) {
  return `${first.trim()[0] ?? ""}${last.trim()[0] ?? ""}`.toUpperCase();
}
