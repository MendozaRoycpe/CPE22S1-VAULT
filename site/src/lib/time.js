// Philippine-time helpers for the class schedule.
export const toMinutes = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

export function formatTime(t) {
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

export function manilaNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila', weekday: 'long', hour: '2-digit', minute: '2-digit', hour12: false,
    year: 'numeric', month: 'long', day: 'numeric'
  }).formatToParts(date);
  const get = type => (parts.find(p => p.type === type) || {}).value;
  return {
    day: get('weekday'),
    minutes: (Number(get('hour')) % 24) * 60 + Number(get('minute')),
    label: `${get('weekday')}, ${get('month')} ${get('day')}, ${get('year')}`
  };
}

const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
export function relativeDate(date) {
  const diff = date - Date.now();
  const days = Math.round(diff / 86400000);
  if (Math.abs(days) < 1) {
    const hours = Math.round(diff / 3600000);
    return Math.abs(hours) < 1 ? 'just now' : rtf.format(hours, 'hour');
  }
  return rtf.format(days, 'day');
}
