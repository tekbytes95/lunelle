import { projectId, dataset, studioHost } from '../../studio/sanity.project.js';

/** Sanity is switched on once a real project ID is in studio/sanity.project.js. */
export const SANITY_ON = !!projectId && !projectId.startsWith('REPLACE');

export const STUDIO_URL = `https://${studioHost}.sanity.studio`;

const API = `https://${projectId}.apicdn.sanity.io/v2025-02-19/data/query/${dataset}`;

const EVENTS_QUERY = `*[_type == "event" && defined(date)] | order(date asc) {
  "id": _id, title, date, time, venue, description,
  "photos": photos[].asset->url
}`;

/** Published events from Sanity's public CDN (no token needed; the dataset is public). */
export async function fetchEvents() {
  const res = await fetch(`${API}?query=${encodeURIComponent(EVENTS_QUERY)}`);
  if (!res.ok) throw new Error(`Sanity answered ${res.status}`);
  const { result } = await res.json();
  return (result || []).map((e) => ({ ...e, photos: (e.photos || []).filter(Boolean) }));
}
