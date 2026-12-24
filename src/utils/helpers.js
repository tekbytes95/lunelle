/** Join class names, skipping falsy values. */
export const cx = (...parts) => parts.filter(Boolean).join(' ');

/** Show a value, or a soft "coming soon" line while it is still empty. */
export const orSoon = (v, what) => v || `${what} coming soon`;

/** Today's local date as YYYY-MM-DD. */
export const todayISO = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const formatDate = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};

export const validators = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Add your name so we know who it’s from.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Add an email like name@example.com, so we can reply.'),
  message: (v) => (v.trim().length >= 5 ? '' : 'Write a short message.'),
};

/** Sends the contact form to the café's inbox through the form service in data/contact.js. */
export async function sendMessage(endpoint, data) {
  if (!endpoint) {
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true, preview: true };
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...data, _subject: `New message from ${data.name} — Cafe Lunelle website` }),
  });
  return { ok: res.ok, preview: false };
}
