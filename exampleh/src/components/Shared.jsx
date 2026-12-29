import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useHospital } from '../context/HospitalContext';
import {
  badPhone, getDoctorImage, mobileDigits, niceDate, stamp, t12, telHref, uid,
} from '../data/hospitalData';

export const Icon = ({ name }) => <i className={`ti ti-${name}`} aria-hidden="true" />;

export function Logo() {
  const { db } = useHospital();
  return (
    <Link className="logo cw-logo" to="/">
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M18 4h10v11h11v10H28v11H18V25H7V15h11z" fill="#0e5fa8" opacity=".18" transform="translate(3 4)" />
        <path d="M18 6h10v11h11v10H28v11H18V27H7V17h11z" fill="#0e5fa8" />
        <path d="M24 6h4v11h11v10H28v11h-4z" fill="#1778c2" opacity=".45" />
        <path d="M20.5 14h5v5.5H31v5h-5.5V30h-5v-5.5H15v-5h5.5z" fill="#fff" />
      </svg>
      <span>
        <b>{db.site.name.toUpperCase()}</b>
        <small>HOSPITAL</small>
      </span>
    </Link>
  );
}

export function PageIntro({ title, lead }) {
  const { t } = useHospital();
  return (
    <section className="sec sky" style={{ padding: '52px 0' }}>
      <div className="wrap">
        <p className="crumb">
          <Link to="/">{t('Home')}</Link> / {t(title)}
        </p>
        <h1>{t(title)}</h1>
        <p className="lead">{lead}</p>
      </div>
    </section>
  );
}

export const Section = ({ children, tone = '' }) => (
  <section className={`sec ${tone}`}>
    <div className="wrap">{children}</div>
  </section>
);

export function SectionHeader({ title, to }) {
  const { t } = useHospital();
  return (
    <div className="row between">
      <h2>{t(title)}</h2>
      <Link className="btn out" to={to}>{t('View all')}</Link>
    </div>
  );
}

export function SmartImg({ src, alt, pos = 'center', fallbackIcon = 'building-hospital' }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div className="noimg">
        <Icon name={fallbackIcon} />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      style={{ objectPosition: pos }}
      onError={() => setFailed(true)}
    />
  );
}

export function DocTag({ doc }) {
  const { isToday } = useHospital();
  if (doc.status !== 'Available') return <span className="tag r">On leave</span>;
  if (isToday(doc)) return <span className="tag g">Consulting today</span>;
  return <span className="tag">Next: {doc.days.join(', ')}</span>;
}

export function DoctorCard({ doc }) {
  const { deptName, t } = useHospital();
  return (
    <article className="card h x-doc">
      <Link className="face" to={`/doctor/${doc.id}`} aria-label={doc.name}>
        <SmartImg src={getDoctorImage(doc)} alt={doc.name} pos="center top" fallbackIcon="user" />
        <DocTag doc={doc} />
      </Link>
      <div className="body">
        <span className="tag y">Sample profile</span>
        <h3>{doc.name}</h3>
        <span className="spec">{deptName(doc.dept)}</span>
        <dl>
          <div><Icon name="certificate" /><span>{doc.qual}</span></div>
          <div><Icon name="briefcase" /><span>{doc.exp}</span></div>
          <div><Icon name="calendar" /><span>{doc.days.join(', ')}, {t12(doc.start)} – {t12(doc.end)}</span></div>
        </dl>
        <div className="row">
          <Link className="btn sm out" to={`/doctor/${doc.id}`}>{t('View profile')}</Link>
          {doc.status === 'Available' && (
            <Link className="btn sm" to={`/book?doctor=${doc.id}`}>{t('Book')}</Link>
          )}
        </div>
      </div>
    </article>
  );
}

export function DepartmentCard({ dept }) {
  return (
    <Link className="card x-dept" to={`/department/${dept.id}`}>
      <span className="ico"><Icon name={dept.icon} /></span>
      <span>
        <h3>{dept.name}</h3>
        <p>{dept.intro}</p>
      </span>
    </Link>
  );
}

export function PackCard({ pack, onEnquire }) {
  return (
    <div className="card h">
      <div className="body">
        <span className="ico"><Icon name="clipboard-heart" /></span>
        <h3>{pack.name}</h3>
        <ul className="dots small">
          {pack.tests.map((test, i) => <li key={i}>{test}</li>)}
        </ul>
        <p className="small">{pack.prep}</p>
        <b>{pack.price || 'Price on request'}</b>
        <button type="button" className="btn out" onClick={() => onEnquire(pack)}>Enquire</button>
      </div>
    </div>
  );
}

export function NewsCard({ item }) {
  return (
    <Link className="card" to={`/article/${item.id}`}>
      <div className="body">
        <span className="tag">{item.type}</span>
        <h3>{item.name}</h3>
        <p>{item.text.slice(0, 110)}{item.text.length > 110 ? '…' : ''}</p>
        <small>{niceDate(item.date)}</small>
      </div>
    </Link>
  );
}

export function EmergencyBanner() {
  const { db, t } = useHospital();
  return (
    <section className="sec emer" style={{ padding: '42px 0' }}>
      <div className="wrap row between">
        <div style={{ maxWidth: 720 }}>
          <h2>{t('Medical emergency?')}</h2>
          <p style={{ marginTop: 8 }}>
            {t('For medical emergencies, contact emergency services or visit the nearest emergency department immediately. Do not wait for a website response.')}
          </p>
        </div>
        <div className="row">
          <a className="btn" href="tel:112"><Icon name="phone-call" />Call 112</a>
          <a className="btn" href={telHref(db.site.emergency)}>{db.site.emergency}</a>
        </div>
      </div>
    </section>
  );
}

export function MessageForm({ type, topics, showRating = false, onDone }) {
  const { updateDb } = useHospital();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(topics[0] || '');
  const [rating, setRating] = useState('5 - Very good');
  const [text, setText] = useState('');
  const [consent, setConsent] = useState(false);
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr('Enter your name.');
    if (badPhone(phone)) return setErr('Enter a valid 10-digit Indian mobile number.');
    if (text.trim().length < 5) return setErr('Enter a short message.');
    if (!consent) return setErr('Please agree to be contacted.');
    setErr('');
    updateDb((prev) => ({
      ...prev,
      messages: [
        {
          id: uid(),
          time: stamp(),
          type,
          topic: showRating ? `${topic} (${rating})` : topic,
          name: name.trim(),
          phone: mobileDigits(phone),
          text: text.trim(),
          status: 'New',
        },
        ...prev.messages,
      ],
    }), `New message: ${type}`);
    setSent(true);
    if (onDone) onDone();
  };

  if (sent) {
    return (
      <div className="panel">
        <span className="ico"><Icon name="circle-check" /></span>
        <h2 className="mt">Thank you</h2>
        <p className="mt">Your message has been recorded in this demo.</p>
      </div>
    );
  }

  return (
    <form className="panel form" onSubmit={handleSubmit} noValidate>
      <label>
        Your name
        <input value={name} onChange={(e) => { setName(e.target.value); setErr(''); }} autoComplete="name" />
      </label>
      <label>
        Mobile number
        <input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setErr(''); }} autoComplete="tel" />
      </label>
      <label className="full">
        Topic
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((x) => <option key={x} value={x}>{x}</option>)}
        </select>
      </label>
      {showRating && (
        <label className="full">
          Overall experience
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            {['5 - Very good', '4 - Good', '3 - Average', '2 - Poor', '1 - Very poor'].map((x) => (
              <option key={x} value={x}>{x}</option>
            ))}
          </select>
        </label>
      )}
      <label className="full">
        Message
        <textarea rows={4} value={text} onChange={(e) => { setText(e.target.value); setErr(''); }} />
      </label>
      <label className="full">
        <input type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setErr(''); }} /> I agree to be contacted about this message.
      </label>
      <p className="small full">Please do not include reports or detailed medical history.</p>
      {err && <p className="err full" role="alert">{err}</p>}
      <button className="btn full" type="submit">Submit</button>
    </form>
  );
}
