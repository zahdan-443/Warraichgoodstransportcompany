import type { Reminder } from './notificationService';

function pad(n: number) { return String(n).padStart(2, '0'); }

function toIcsDate(iso: string) {
  const d = new Date(iso);
  // UTC format YYYYMMDDTHHMMSSZ
  return (
    d.getUTCFullYear().toString() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

function escapeIcs(text: string) {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function downloadReminderIcs(reminder: Reminder) {
  if (typeof window === 'undefined') return;
  const dtStart = toIcsDate(reminder.when);
  const end = new Date(new Date(reminder.when).getTime() + 30 * 60 * 1000).toISOString();
  const dtEnd = toIcsDate(end);
  const uid = `${reminder.id}@warraichgoods`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Warraich Goods//Munshi//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${toIcsDate(new Date().toISOString())}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcs(reminder.title)}`,
    `DESCRIPTION:${escapeIcs(reminder.notes || '')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${reminder.title.replace(/[^a-z0-9-_]+/gi, '_').slice(0, 40) || 'reminder'}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function googleCalendarUrl(reminder: Reminder) {
  const start = toIcsDate(reminder.when);
  const end = toIcsDate(new Date(new Date(reminder.when).getTime() + 30 * 60 * 1000).toISOString());
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: reminder.title,
    details: reminder.notes || '',
    dates: `${start}/${end}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
