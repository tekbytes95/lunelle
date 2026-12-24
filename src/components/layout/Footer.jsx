import { navigation } from '../../data/navigation.js';
import { contact } from '../../data/contact.js';
import { orSoon } from '../../utils/helpers.js';
import Logo from '../common/Logo.jsx';
import Reveal from '../common/Reveal.jsx';
import { STUDIO_URL } from '../../data/sanity.js';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <Reveal className="foot-brand">
          <Logo />
          <p>A place where beautiful flavours, warm moments and unforgettable experiences come together.</p>
        </Reveal>
        <Reveal className="foot-col" delay={100}>
          <h3>Quick links</h3>
          {navigation.map((n) => (
            <a key={n.id} href={n.href}>{n.label}</a>
          ))}
        </Reveal>
        <Reveal className="foot-col" delay={200}>
          <h3>Visit</h3>
          <p>{orSoon(contact.address, 'Address')}</p>
          <p>{orSoon(contact.phone, 'Phone number')}</p>
          <p>{orSoon(contact.email, 'Email')}</p>
        </Reveal>
        <Reveal className="foot-col" delay={300}>
          <h3>Follow us</h3>
          <p>Stay connected with Cafe Lunelle.</p>
          {contact.instagram ? (
            <a href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noreferrer">@{contact.instagram}</a>
          ) : (
            <p>Instagram coming soon</p>
          )}
        </Reveal>
      </div>
      <div className="foot-base">
        <span>© 2026 Cafe Lunelle. All rights reserved.</span>
        {/* opens the café's Sanity Studio, where staff manage events */}
        <a className="foot-staff" href={STUDIO_URL} target="_blank" rel="noreferrer">Staff login</a>
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top ↑</a>
      </div>
    </footer>
  );
}
