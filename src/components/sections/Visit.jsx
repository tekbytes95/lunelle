import { contact } from '../../data/contact.js';
import { orSoon } from '../../utils/helpers.js';
import Reveal from '../common/Reveal.jsx';

const ICONS = {
  pin: <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4.5l3 2" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
};

export const visitItems = () => [
  { icon: 'pin', title: 'Visit us', lead: 'Discover Cafe Lunelle', text: orSoon(contact.address, 'Address') },
  { icon: 'clock', title: 'Opening hours', lead: contact.days, text: orSoon(contact.hours, 'Opening times') },
  { icon: 'phone', title: 'Get in touch', lead: "We'd love to hear from you", text: orSoon(contact.phone, 'Phone number') },
];

export function VisitIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

export default function Visit() {
  return (
    <section className="visit" id="visit">
      <div className="visit-grid">
        {visitItems().map((v, i) => (
          <Reveal key={v.title} className="visit-item" delay={i * 120}>
            <span className="visit-icon"><VisitIcon name={v.icon} /></span>
            <h3>{v.title}</h3>
            <p className="visit-lead">{v.lead}</p>
            <p>{v.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
