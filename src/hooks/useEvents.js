import { useCallback, useEffect, useRef, useState } from 'react';
import { photoLibrary, sampleEvents } from '../data/events.js';
import { SANITY_ON, fetchEvents } from '../data/sanity.js';
import { todayISO } from '../utils/helpers.js';

/*
  Events come from Sanity once the project ID is set (studio/sanity.project.js); the café
  edits them in its own Studio. Until then this hook runs the browser-only DEMO, so the
  admin demo at #events-admin can be tried.
*/
const KEY = 'lunelle-events-demo';

const readDemo = () => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* storage unavailable — fall back to samples */
  }
  return sampleEvents;
};

/** A photo is a Sanity image URL, an uploaded image (data URL) or a demo library id. */
export const photoUrl = (p) => {
  if (!p) return photoLibrary[0].src;
  if (p.startsWith('https://cdn.sanity.io/')) return `${p}?w=1200&fit=max&auto=format`;
  if (p.startsWith('data:') || p.startsWith('http')) return p;
  return photoLibrary.find((x) => x.id === p)?.src || photoLibrary[0].src;
};
export const eventPhotos = (event) => (event.photos?.length ? event.photos : [photoLibrary[0].id]).map(photoUrl);

// one shared fetch per page load, so every component sees the same list
let live = null;
const loadLive = () => (live ||= fetchEvents().catch((err) => { live = null; throw err; }));

export function useEvents() {
  const [events, setEvents] = useState(() => (SANITY_ON ? [] : readDemo()));
  const [status, setStatus] = useState(SANITY_ON ? 'loading' : 'ready'); // loading | ready | error
  const [storageFull, setStorageFull] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (!SANITY_ON) return undefined;
    let alive = true;
    loadLive()
      .then((list) => { if (alive) { setEvents(list); setStatus('ready'); } })
      .catch(() => { if (alive) setStatus('error'); });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (SANITY_ON) return;
    if (first.current) { first.current = false; return; }
    try {
      localStorage.setItem(KEY, JSON.stringify(events));
      setStorageFull(false);
    } catch {
      setStorageFull(true); // too many uploaded photos for this browser's demo storage
    }
  }, [events]);

  const save = useCallback((ev) => {
    setEvents((list) => (list.some((e) => e.id === ev.id) ? list.map((e) => (e.id === ev.id ? ev : e)) : [...list, ev]));
  }, []);
  const remove = useCallback((id) => setEvents((list) => list.filter((e) => e.id !== id)), []);
  const reset = useCallback(() => setEvents(sampleEvents), []);

  const today = todayISO();
  const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const past = events.filter((e) => e.date < today).sort((a, b) => b.date.localeCompare(a.date));

  return { events, upcoming, past, save, remove, reset, storageFull, status, live: SANITY_ON };
}
