export type Reminder = {
  id: string;
  title: string;
  notes?: string;
  when: string; // ISO datetime
  createdAt: string;
};

const REMINDERS_KEY = 'wg_reminders_v1';

function safeRead(): Reminder[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(REMINDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function safeWrite(reminders: Reminder[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
}

export function getReminders(): Reminder[] {
  return safeRead().sort((a, b) => a.when.localeCompare(b.when));
}

export function saveReminder(reminder: Omit<Reminder, 'id' | 'createdAt'>): Reminder {
  const next: Reminder = {
    id: `rem_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ...reminder,
  };
  const all = safeRead();
  all.push(next);
  safeWrite(all);
  return next;
}

export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'denied';
  if (Notification.permission !== 'default') return Notification.permission;
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
}

export function showLocalNotification(title: string, body?: string) {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;
  try {
    new Notification(title, { body });
    return true;
  } catch {
    return false;
  }
}
