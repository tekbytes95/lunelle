import { useRef, useState } from 'react';
import { useEvents, eventPhotos, photoUrl } from '../hooks/useEvents.js';
import { photoLibrary, venueOptions } from '../data/events.js';
import { cx, formatDate, todayISO } from '../utils/helpers.js';
import Logo from '../components/common/Logo.jsx';
import { SANITY_ON, STUDIO_URL } from '../data/sanity.js';

const blank = () => ({
  id: `e${Date.now()}`,
  title: '',
  date: '',
  time: '',
  venue: venueOptions[0],
  description: '',
  photos: [photoLibrary[0].id],
});

/** Shrink an uploaded photo so a big phone picture stays light. */
const resizeImage = (file) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, 1000 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * s);
      c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL('image/jpeg', 0.78));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });

const MAX_PAST = 12;

export default function EventsAdmin() {
  if (SANITY_ON) return <StudioLink />;
  return <EventsAdminDemo />;
}

/** Once Sanity is set up, events are edited in the café's own Studio. */
function StudioLink() {
  return (
    <section className="adm adm-studio">
      <Logo />
      <h1>Manage events</h1>
      <p>Events are edited in the Cafe Lunelle Studio. Sign in there to add, change or remove events and their photos — changes show here within a minute.</p>
      <a className="btn btn-solid" href={STUDIO_URL} target="_blank" rel="noreferrer"><span>Open the Studio</span></a>
      <p className="adm-studio-url">{STUDIO_URL.replace('https://', '')}</p>
    </section>
  );
}

function EventsAdminDemo() {
  const { events, save, remove, reset, storageFull } = useEvents();
  const [draft, setDraft] = useState(null);
  const [errors, setErrors] = useState({});
  const [confirmId, setConfirmId] = useState(null);
  const [flash, setFlash] = useState('');
  const fileRef = useRef(null);

  const today = todayISO();
  const sorted = [...events].sort((a, b) => b.date.localeCompare(a.date));
  const set = (k) => (e) => setDraft((d) => ({ ...d, [k]: e.target.value }));
  // An event dated before today has happened: it can hold several photos. Upcoming ones hold one.
  const multi = !!draft?.date && draft.date < today;

  const notify = (msg) => {
    setFlash(msg);
    setTimeout(() => setFlash(''), 2800);
  };

  const pick = (p) =>
    setDraft((d) => {
      if (!multi) return { ...d, photos: [p] };
      if (d.photos.includes(p)) return d.photos.length > 1 ? { ...d, photos: d.photos.filter((x) => x !== p) } : d;
      if (d.photos.length >= MAX_PAST) return d;
      return { ...d, photos: [...d.photos, p] };
    });

  const drop = (p) => setDraft((d) => (d.photos.length > 1 ? { ...d, photos: d.photos.filter((x) => x !== p) } : d));

  const onUpload = async (e) => {
    const files = [...(e.target.files || [])];
    e.target.value = '';
    if (!files.length) return;
    try {
      const data = await Promise.all((multi ? files : files.slice(0, 1)).map(resizeImage));
      setDraft((d) => {
        if (!multi) return { ...d, photos: [data[0]] };
        const room = MAX_PAST - d.photos.length;
        if (data.length > room) notify(`Up to ${MAX_PAST} photos per event — added the first ${Math.max(room, 0)}.`);
        return { ...d, photos: [...d.photos, ...data.slice(0, Math.max(room, 0))] };
      });
    } catch {
      notify("That photo couldn't be read. Try a JPG or PNG.");
    }
  };

  const onSave = (e) => {
    e.preventDefault();
    const er = {
      title: draft.title.trim() ? '' : 'Give the event a title.',
      date: draft.date ? '' : 'Pick the event date.',
    };
    setErrors(er);
    if (er.title || er.date) return;
    const photos = multi ? draft.photos : draft.photos.slice(0, 1);
    save({ ...draft, title: draft.title.trim(), photos });
    notify(events.some((x) => x.id === draft.id) ? 'Event updated' : 'Event published');
    setDraft(null);
  };

  return (
    <section className="adm">
      <div className="adm-banner">
        Admin demo — in the real version the café signs in with its own account, and changes go live on the website for everyone.
        Here, changes are only saved in this browser.
      </div>

      <div className="adm-shell">
        <aside className="adm-side">
          <Logo />
          <p className="adm-who">Signed in as <b>Lunelle admin</b></p>
          <nav>
            <span className="is-on">Events</span>
            <a href="#events">View on website ↗</a>
          </nav>
        </aside>

        <div className="adm-main">
          <header className="adm-head">
            <div>
              <h1>Events</h1>
              <p>{events.length} events · upcoming ones move to “Already happened” on their own after the date.</p>
            </div>
            <button type="button" className="adm-btn adm-primary" onClick={() => { setDraft(blank()); setErrors({}); }}>
              + New event
            </button>
          </header>

          {storageFull && (
            <p className="adm-warn" role="alert">
              This browser's demo storage is full, so the last change may not be kept after a reload. Remove a few uploaded photos.
            </p>
          )}

          {draft && (
            <form className="adm-form" onSubmit={onSave} noValidate>
              <h2>{events.some((x) => x.id === draft.id) ? 'Edit event' : 'New event'}</h2>
              <div className="adm-grid">
                <label className="full">
                  <span>Title <i>*</i></span>
                  <input id="ev-title" value={draft.title} onChange={set('title')} placeholder="e.g. Garden supper evening" aria-invalid={!!errors.title} />
                  {errors.title && <span className="adm-err">{errors.title}</span>}
                </label>
                <label>
                  <span>Date <i>*</i></span>
                  <input id="ev-date" type="date" value={draft.date} onChange={set('date')} aria-invalid={!!errors.date} />
                  {errors.date && <span className="adm-err">{errors.date}</span>}
                </label>
                <label>
                  Time
                  <input id="ev-time" value={draft.time} onChange={set('time')} placeholder="e.g. 7:00 PM" />
                </label>
                <label className="full">
                  Where
                  <select id="ev-venue" value={draft.venue} onChange={set('venue')}>
                    {venueOptions.map((v) => <option key={v}>{v}</option>)}
                  </select>
                </label>
                <label className="full">
                  Description
                  <textarea id="ev-desc" rows="3" value={draft.description} onChange={set('description')} placeholder="A line or two about the event" />
                </label>

                <div className="full">
                  <span className="adm-label">{multi ? `Photos (${draft.photos.length})` : 'Photo'}</span>
                  <p className="adm-hint">
                    {multi
                      ? `This event has happened, so you can add several photos (up to ${MAX_PAST}). Visitors swipe through them. The first photo shows first.`
                      : 'Upcoming events show one photo. Once the date has passed, you can come back and add more.'}
                  </p>

                  {multi && (
                    <ul className="adm-chosen">
                      {draft.photos.map((p, n) => (
                        <li key={p.slice(0, 40) + n}>
                          <img src={photoUrl(p)} alt="" />
                          <button type="button" aria-label={`Remove photo ${n + 1}`} disabled={draft.photos.length < 2} onClick={() => drop(p)}>×</button>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="adm-photos">
                    {photoLibrary.map((p) => (
                      <button
                        type="button"
                        key={p.id}
                        className={cx(draft.photos.includes(p.id) && 'is-on')}
                        onClick={() => pick(p.id)}
                        aria-label={p.label}
                        aria-pressed={draft.photos.includes(p.id)}
                        title={p.label}
                      >
                        <img src={p.src} alt="" />
                      </button>
                    ))}
                    <button
                      type="button"
                      className={cx('adm-upload', !multi && draft.photos[0]?.startsWith('data:') && 'is-on')}
                      onClick={() => fileRef.current?.click()}
                    >
                      {!multi && draft.photos[0]?.startsWith('data:') ? (
                        <img src={draft.photos[0]} alt="Uploaded" />
                      ) : (
                        <span>{multi ? <>Upload<br />photos</> : <>Upload<br />photo</>}</span>
                      )}
                    </button>
                    <input ref={fileRef} type="file" accept="image/*" multiple={multi} hidden onChange={onUpload} />
                  </div>
                </div>
              </div>
              <div className="adm-actions">
                <button type="button" className="adm-btn" onClick={() => setDraft(null)}>Cancel</button>
                <button type="submit" className="adm-btn adm-primary">Publish</button>
              </div>
            </form>
          )}

          <ul className="adm-list">
            {sorted.map((e) => {
              const ph = eventPhotos(e);
              return (
                <li key={e.id}>
                  <img src={ph[0]} alt="" />
                  <div className="adm-info">
                    <b>{e.title}</b>
                    <span>{formatDate(e.date)}{e.time && ` · ${e.time}`} · {e.venue}{ph.length > 1 && ` · ${ph.length} photos`}</span>
                  </div>
                  <span className={cx('adm-status', e.date < today && 'is-past')}>{e.date < today ? 'Already happened' : 'Upcoming'}</span>
                  {confirmId === e.id ? (
                    <span className="adm-confirm">
                      Delete “{e.title}”?
                      <button type="button" className="adm-btn adm-danger" onClick={() => { remove(e.id); setConfirmId(null); notify('Event deleted'); }}>Delete event</button>
                      <button type="button" className="adm-btn" onClick={() => setConfirmId(null)}>Keep</button>
                    </span>
                  ) : (
                    <span className="adm-row-actions">
                      <button type="button" className="adm-btn" onClick={() => { setDraft({ ...e, photos: e.photos?.length ? e.photos : [photoLibrary[0].id] }); setErrors({}); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                        {e.date < today ? 'Edit / add photos' : 'Edit'}
                      </button>
                      <button type="button" className="adm-btn" onClick={() => setConfirmId(e.id)}>Delete</button>
                    </span>
                  )}
                </li>
              );
            })}
            {!events.length && <li className="adm-none">No events yet. Click “+ New event” to add the first one.</li>}
          </ul>

          <button type="button" className="adm-reset" onClick={() => { reset(); notify('Sample events restored'); }}>
            Reset demo to sample events
          </button>
        </div>
      </div>

      <div className={cx('adm-toast', flash && 'is-on')} role="status" aria-live="polite">{flash}</div>
    </section>
  );
}
