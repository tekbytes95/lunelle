import { useState } from 'react';
import PageHead from '../components/common/PageHead.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import { visitItems, VisitIcon } from '../components/sections/Visit.jsx';
import { contact } from '../data/contact.js';
import { cx, sendMessage, validators } from '../utils/helpers.js';

const EMPTY = { name: '', email: '', message: '' };

function MessageForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | sent | preview | failed

  const check = (k, v) => validators[k](v);
  const onChange = (k) => (e) => {
    const v = e.target.value;
    setValues((x) => ({ ...x, [k]: v }));
    if (errors[k] && !check(k, v)) setErrors((x) => ({ ...x, [k]: '' })); // clear as soon as it's fixed
    if (state === 'failed') setState('idle');
  };
  const onBlur = (k) => () => {
    setTouched((x) => ({ ...x, [k]: true }));
    setErrors((x) => ({ ...x, [k]: check(k, values[k]) }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = { name: check('name', values.name), email: check('email', values.email), message: check('message', values.message) };
    setErrors(er);
    setTouched({ name: true, email: true, message: true });
    const firstBad = Object.keys(er).find((k) => er[k]);
    if (firstBad) {
      document.getElementById(`msg-${firstBad}`)?.focus();
      return;
    }
    setState('sending');
    try {
      const r = await sendMessage(contact.formEndpoint, {
        name: values.name.trim(), email: values.email.trim(), message: values.message.trim(),
      });
      if (!r.ok) throw new Error('not sent');
      setState(r.preview ? 'preview' : 'sent');
      setValues(EMPTY);
      setTouched({});
    } catch {
      setState('failed');
    }
  };

  if (state === 'sent' || state === 'preview') {
    return (
      <div className="msg-done" role="status">
        <h3>{state === 'sent' ? 'Thank you — message sent' : 'Preview — message not sent'}</h3>
        <p>
          {state === 'sent'
            ? 'It’s on its way to the Cafe Lunelle team. We’ll reply to your email soon.'
            : 'The form isn’t connected to the café’s inbox yet, so nothing was sent. Everything else works.'}
        </p>
        <button type="button" className="btn btn-line" onClick={() => setState('idle')}><span>Write another message</span></button>
      </div>
    );
  }

  const field = (k, label, props) => (
    <label className={cx('msg-field', errors[k] && touched[k] && 'is-bad')}>
      <span>{label}</span>
      {props.as === 'textarea' ? (
        <textarea id={`msg-${k}`} rows="4" value={values[k]} onChange={onChange(k)} onBlur={onBlur(k)} aria-invalid={!!(errors[k] && touched[k])} aria-describedby={`msg-${k}-err`} />
      ) : (
        <input id={`msg-${k}`} type={props.type} autoComplete={props.auto} value={values[k]} onChange={onChange(k)} onBlur={onBlur(k)} aria-invalid={!!(errors[k] && touched[k])} aria-describedby={`msg-${k}-err`} />
      )}
      <em id={`msg-${k}-err`} className="msg-err">{touched[k] ? errors[k] : ''}</em>
    </label>
  );

  return (
    <form className="msg-form" onSubmit={onSubmit} noValidate>
      <div className="msg-row">
        {field('name', 'Name', { type: 'text', auto: 'name' })}
        {field('email', 'Email', { type: 'email', auto: 'email' })}
      </div>
      {field('message', 'Message', { as: 'textarea' })}
      {state === 'failed' && (
        <p className="msg-fail" role="alert">Your message couldn’t be sent. Check your connection and try again{contact.email ? `, or email us at ${contact.email}` : ''}.</p>
      )}
      <button type="submit" className="btn btn-solid msg-send" disabled={state === 'sending'}>
        <span>{state === 'sending' ? 'Sending…' : 'Send message'}</span>
      </button>
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <PageHead kicker="Contact us" title="Come And Visit" text="We'd love to hear from you." />
      <section className="band ct-band">
        <div className="ct-cards">
          {visitItems().map((v, i) => (
            <Reveal key={v.title} className="ct-card" delay={i * 120}>
              <span className="visit-icon"><VisitIcon name={v.icon} /></span>
              <h3>{v.title}</h3>
              <p className="visit-lead">{v.lead}</p>
              <p>{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band band-alt msg-band">
        <SectionHeading align="center" kicker="Write to us" title="Send Us A Message" text="Questions, bookings or a kind word — leave your name and email and we'll get back to you." />
        <Reveal className="msg-wrap"><MessageForm /></Reveal>
      </section>
    </>
  );
}
