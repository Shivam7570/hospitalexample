import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useHospital } from '../context/HospitalContext';
import { NAV, telHref } from '../data/hospitalData';
import { Icon, Logo } from './Shared';

export function Layout({ children }) {
  const { db, lang, toggleLang, t, toastMsg, dialogContent, closeDialog, directionsLink } = useHospital();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const dialogRef = useRef(null);
  const s = db.site;

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (dialogContent && !el.open) el.showModal();
    if (!dialogContent && el.open) el.close();
  }, [dialogContent]);

  const activePath =
    pathname.startsWith('/department') ? '/departments' :
    pathname.startsWith('/doctor') ? '/doctors' :
    pathname.startsWith('/article') ? '/news' : pathname;

  const focusMain = () => document.getElementById('app')?.focus();

  return (
    <>
      <button type="button" className="skip" onClick={focusMain}>Skip to content</button>
      <p className="demo">Demo website by Vdigimarks. The hospital, doctors, facilities and patient data are samples.</p>

      <header className="cw-header">
        <div className="wrap nav cw-nav">
          <Logo />
          <nav className={`links cw-links ${menuOpen ? 'show' : ''}`} id="links" aria-label="Main">
            {[
              ['/', 'HOME'],
              ['/about', 'ABOUT US'],
              ['/facilities', 'SERVICES'],
              ['/departments', 'SPECIALTIES'],
              ['/patients/new', 'PATIENTS & VISITORS'],
              ['/doctors', 'DOCTORS'],
              ['/contact', 'CONTACT'],
            ].map(([p, label]) => {
              const isAct = p === '/' ? pathname === '/' : activePath === p || (p === '/patients/new' && pathname.startsWith('/patients'));
              return (
                <Link
                  key={p}
                  to={p}
                  className={isAct ? 'on' : ''}
                  aria-current={isAct ? 'page' : undefined}
                >
                  {label}
                </Link>
              );
            })}
            <Link
              className="cw-portal-mob"
              to="/portal"
            >
              <Icon name="user-circle" /> {t('Patient Portal')}
            </Link>
            <button
              type="button"
              className="cw-lang-mob"
              onClick={toggleLang}
              aria-label={lang === 'hi' ? 'Switch to English' : 'हिन्दी में बदलें'}
            >
              <Icon name="language" /> {lang === 'hi' ? 'English' : 'हिन्दी'}
            </button>
          </nav>
          <div className="row acts cw-acts">
            <button
              type="button"
              className="cw-lang-desk"
              onClick={toggleLang}
              aria-label={lang === 'hi' ? 'Switch to English' : 'हिन्दी में बदलें'}
              title={lang === 'hi' ? 'Switch to English' : 'हिन्दी में बदलें'}
            >
              {lang === 'hi' ? 'EN' : 'हिं'}
            </button>
            <Link className="cw-book-btn" to="/book">
              <Icon name="calendar-event" />
              {t('Book Appointment').toUpperCase()}
            </Link>
          </div>
          <button
            type="button"
            className="burger"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="links"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      <main id="app" tabIndex={-1}>{children}</main>

      <footer>
        <div className="wrap">
          <div className="cols">
            <div>
              <Logo />
              <p style={{ margin: '14px 0' }}>Patient-focused care, clear information and simple appointment requests.</p>
              <div className="row">
                <a href={s.facebook} target="_blank" rel="noreferrer">Facebook</a>
                <a href={s.instagram} target="_blank" rel="noreferrer">Instagram</a>
                <a href={s.google} target="_blank" rel="noreferrer">Google</a>
              </div>
            </div>
            <div>
              <h2>Quick links</h2>
              <ul>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/doctors">Doctors</Link></li>
                <li><Link to="/book">Book Appointment</Link></li>
                <li><Link to="/packages">Health Packages</Link></li>
                <li><Link to="/news">News &amp; Events</Link></li>
                <li><Link to="/careers">Careers</Link></li>
                <li><Link to="/faq">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h2>Departments</h2>
              <ul>
                {db.departments.slice(0, 7).map((d) => (
                  <li key={d.id}><Link to={`/department/${d.id}`}>{d.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Patients</h2>
              <ul>
                <li><Link to="/patients/new">Patient Information</Link></li>
                <li><Link to="/patients/rights">Patient Rights</Link></li>
                <li><Link to="/diagnostics">Diagnostics</Link></li>
                <li><Link to="/feedback">Feedback &amp; Complaints</Link></li>
                <li><Link to="/portal">Patient Portal</Link></li>
                <li><Link to="/emergency">Emergency</Link></li>
                <li><Link to="/admin">Staff Login</Link></li>
              </ul>
            </div>
            <div>
              <h2>Contact</h2>
              <address>{s.address}</address>
              <p style={{ margin: '10px 0' }}>
                <a href={telHref(s.phone)}>{s.phone}</a><br />
                <a href={`mailto:${s.email}`}>{s.email}</a><br />
                Emergency: <a href={telHref(s.emergency)}>{s.emergency}</a>
              </p>
              <a href={directionsLink()} target="_blank" rel="noreferrer">Get directions</a>
            </div>
          </div>
          <div className="end">
            <span>© 2026 {s.name} {s.type}. All rights reserved.</span>
            <span>
              <Link to="/privacy">Privacy Policy</Link> ·{' '}
              <Link to="/terms">Terms and Conditions</Link> ·{' '}
              <Link to="/disclaimer">Medical Disclaimer</Link> ·{' '}
              <Link to="/sitemap">Sitemap</Link>
            </span>
            <span>Website Designed &amp; Developed by Vdigimarks.</span>
          </div>
        </div>
      </footer>

      <div className="mob">
        <a href={telHref(s.emergency)}><Icon name="phone-call" /> {t('Emergency Call')}</a>
        <Link to="/book">{t('Book Appointment')}</Link>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Details"
        onCancel={(e) => { e.preventDefault(); closeDialog(); }}
        onClick={(e) => { if (e.target === dialogRef.current) closeDialog(); }}
      >
        {dialogContent}
      </dialog>

      {toastMsg && <div className="toast" role="status">{toastMsg}</div>}
    </>
  );
}
