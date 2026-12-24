import { useState } from 'react';
import SplitText from '../components/common/SplitText.jsx';
import Reveal from '../components/common/Reveal.jsx';
import RevealImage from '../components/common/RevealImage.jsx';
import PhotoCarousel from '../components/common/PhotoCarousel.jsx';
import { useEvents, eventPhotos } from '../hooks/useEvents.js';
import { cx } from '../utils/helpers.js';

const dayParts = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return {
    day: d,
    month: date.toLocaleDateString('en-IN', { month: 'short' }),
    full: date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
  };
};

function EventCard({ event, past, delay }) {
  const p = dayParts(event.date);
  const photos = eventPhotos(event);
  return (
    <Reveal as="article" className={cx('ev', past && 'is-past')} delay={delay}>
      <div className="ev-photo">
        {past ? <PhotoCarousel photos={photos} title={event.title} /> : <RevealImage src={photos[0]} alt={event.title} delay={delay} />}
        <span className="ev-date" aria-hidden="true">
          <b>{p.day}</b>
          {p.month}
        </span>
      </div>
      <div className="ev-body">
        {past && <span className="ev-tag">Happened{photos.length > 1 ? ` · ${photos.length} photos` : ''}</span>}
        <h3>{event.title}</h3>
        <p className="ev-meta">
          {p.full}
          {event.time && <> · {event.time}</>}
          <br />
          {event.venue}
        </p>
        {event.description && <p className="ev-text">{event.description}</p>}
      </div>
    </Reveal>
  );
}

export default function Events() {
  const { upcoming, past, status, live } = useEvents();
  const [tab, setTab] = useState('upcoming');
  const list = tab === 'past' ? past : upcoming;

  return (
    <>
      <section className="page-head">
        <Reveal as="p" className="sh-kicker">What's on</Reveal>
        <SplitText as="h1" text="Events at Lunelle" delay={100} />
        <Reveal className="ev-tabs" delay={200} role="tablist" aria-label="Events">
          <button type="button" role="tab" aria-selected={tab === 'upcoming'} className={cx(tab === 'upcoming' && 'is-on')} onClick={() => setTab('upcoming')}>
            Upcoming <span>{upcoming.length}</span>
          </button>
          <button type="button" role="tab" aria-selected={tab === 'past'} className={cx(tab === 'past' && 'is-on')} onClick={() => setTab('past')}>
            Already happened <span>{past.length}</span>
          </button>
        </Reveal>
      </section>

      <section className="band ev-band">
        {status === 'loading' ? (
          <p className="ev-empty ev-loading" role="status">Loading events…</p>
        ) : status === 'error' ? (
          <div className="ev-empty" role="alert">
            <h2>Events couldn't load</h2>
            <p>Check your connection and refresh the page to try again.</p>
          </div>
        ) : list.length ? (
          <div className="ev-list" key={tab}>
            {list.map((e, i) => (
              <EventCard key={e.id} event={e} past={tab === 'past'} delay={i * 90} />
            ))}
          </div>
        ) : (
          <div className="ev-empty">
            <h2>{tab === 'past' ? 'No past events yet' : 'No upcoming events right now'}</h2>
            <p>{tab === 'past' ? 'Events will appear here once they have happened.' : 'Check back soon — new events are added here first.'}</p>
          </div>
        )}
        {!live && (
          <p className="ev-demo-note">
            Demo: these are sample events. <a href="#events-admin">Open the admin demo</a> to add or edit them.
          </p>
        )}
      </section>
    </>
  );
}
