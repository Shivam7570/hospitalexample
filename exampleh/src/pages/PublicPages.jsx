import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useHospital } from '../context/HospitalContext';
import {
  DAYS, DEPT_SCENE, FAQ, HELP, LEGAL, NAV, dayOf, getDoctorImage, getSceneImage, niceDate, t12, telHref,
} from '../data/hospitalData';
import {
  DepartmentCard, DocTag, DoctorCard, EmergencyBanner, Icon, MessageForm, NewsCard, PackCard, PageIntro, Section, SectionHeader, SmartImg,
} from '../components/Shared';

export function HomePage() {
  const { db, isToday, t } = useHospital();
  const navigate = useNavigate();
  const [quickDept, setQuickDept] = useState('');
  const s = db.site;
  const now = db.doctors.filter(isToday);
  const shown = db.facilities.filter((f) => f.visible === 'Yes');
  const mosaic = ['Operation Theatre', 'ICU', 'Pathology Laboratory', 'CT Scan', 'Pharmacy']
    .map((n) => shown.find((f) => f.name === n))
    .filter(Boolean);
  const stack = (now.length ? now : db.doctors).slice(0, 3);
  const heroSrc = s.heroImage || 'images/hospital/hero.jpg';
  const labImg = getSceneImage('lab', 'Laboratory');

  const handleQuick = (e) => {
    e.preventDefault();
    navigate(quickDept ? `/book?dept=${quickDept}` : '/book');
  };

  return (
    <>
      <section className="cw-hero">
        <div
          className="cw-hero-bg"
          aria-hidden="true"
          style={{ backgroundImage: 'url("images/hospital/hero-doctor.jpg")' }}
        />
        <div className="wrap cw-hero-inner">
          <div className="cw-hero-copy">
            <p className="cw-eyebrow">EXPERT CARE. EVERY TIME.</p>
            <h1 className="cw-h1">
              Compassionate Care.<br />Better Every Day.
            </h1>
            <span className="cw-rule" aria-hidden="true" />
            <p className="cw-sub">
              Advanced technology. Expert doctors. Personalized care.<br />
              Here for you and your family, every step of the way.
            </p>
            <div className="cw-cta-row">
              <Link className="cw-primary-btn" to="/book">
                BOOK AN APPOINTMENT
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </Link>
            </div>
            <div className="cw-mob-photo">
              <img src="images/hospital/hero-doctor.jpg" alt={`${s.name} specialist doctor`} fetchPriority="high" />
            </div>
            <div className="cw-pillars">
              {[
                ['heart-handshake', 'PATIENT FIRST', 'Your health and well-being come first'],
                ['users', 'EXPERT TEAM', 'Highly qualified doctors and medical staff'],
                ['shield-plus', 'ADVANCED CARE', 'State-of-the-art technology and modern facilities'],
                ['heart-rate-monitor', '24/7 SUPPORT', 'Round-the-clock care when you need it most'],
              ].map(([icon, title, desc]) => (
                <div className="cw-pillar" key={title}>
                  <span className="cw-pillar-ico"><Icon name={icon} /></span>
                  <b>{title}</b>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="wrap cw-stats-wrap">
        <div className="cw-stats">
          <div className="cw-stat">
            <span className="cw-stat-ico"><Icon name="heart" /></span>
            <div>
              <small>Trusted Care</small>
              <b>{db.departments.length}+</b>
              <span>Specialities</span>
            </div>
          </div>
          <div className="cw-stat">
            <span className="cw-stat-ico"><Icon name="stethoscope" /></span>
            <div>
              <b>{db.doctors.length}+</b>
              <span>Expert Doctors</span>
            </div>
          </div>
          <div className="cw-stat">
            <span className="cw-stat-ico"><Icon name="building-hospital" /></span>
            <div>
              <b>{shown.length}+</b>
              <span>Modern Facilities</span>
            </div>
          </div>
          <div className="cw-stat">
            <span className="cw-stat-ico"><Icon name="award" /></span>
            <div>
              <b>24/7</b>
              <span>Emergency Care</span>
            </div>
          </div>
          <div className="cw-quote">
            <b>Your health.</b>
            <b>Our commitment.</b>
            <span>Together, for a healthier tomorrow.</span>
          </div>
        </div>
      </div>

      <Section>
        <h2>{t('How can we help you today?')}</h2>
        <div className="x-help">
          {[
            ['/book', 'calendar-plus', 'Book an Appointment', 'Choose a doctor and a time that suits you. The hospital then confirms it.'],
            ['/doctors', 'user-search', 'Find a Doctor', 'Search by name or speciality.'],
            ['/departments', 'building-hospital', 'Explore Departments', 'See services and doctors.'],
            ['/diagnostics', 'microscope', 'Diagnostic Services', 'Tests and report guidance.'],
            ['/patients/new', 'report-medical', 'Patient Information', 'Admission, insurance and billing.'],
            ['/contact', 'map-pin', 'Contact & Directions', 'Call, message or find us.'],
            ['/portal', 'user-circle', 'Patient Portal', 'See the demo patient dashboard.'],
          ].map(([to, icon, title, desc]) => (
            <Link key={to} to={to}>
              <span className="ico"><Icon name={icon} /></span>
              <span><h3>{t(title)}</h3><p>{desc}</p></span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="mint">
        <SectionHeader title="Our departments" to="/departments" />
        <div className="x-spec">
          {db.departments.slice(0, 12).map((d) => (
            <Link key={d.id} to={`/department/${d.id}`}>
              <span className="ico"><Icon name={d.icon} /></span>
              <span><h3>{d.name}</h3><p>{d.services.slice(0, 2).join(', ')}</p></span>
              <Icon name="chevron-right" />
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader title="Meet our doctors" to="/doctors" />
        <div className="grid four">
          {db.doctors.slice(0, 4).map((d) => <DoctorCard key={d.id} doc={d} />)}
        </div>
      </Section>

      {mosaic.length > 0 && (
        <Section tone="sky">
          <SectionHeader title="Spaces designed around your care" to="/facilities" />
          <div className="x-mosaic">
            {mosaic.map((f) => {
              const img = f.image ? { src: f.image, pos: 'center' } : getSceneImage(f.scene, f.name);
              return (
                <Link key={f.id} to="/facilities">
                  <SmartImg src={img.src} alt={f.name} pos={img.pos} />
                  <span>{f.name}</span>
                </Link>
              );
            })}
          </div>
        </Section>
      )}

      <Section>
        <div className="two">
          <div className="art">
            <SmartImg src={labImg.src} alt="Laboratory" pos={labImg.pos} />
          </div>
          <div>
            <h2>{t('Clear answers start with good diagnostics')}</h2>
            <p className="lead">Laboratory and imaging services that support your doctor’s advice.</p>
            <ul className="x-list">
              {db.diagnostics.slice(0, 8).map((d) => (
                <li key={d.id}><Icon name={d.icon} />{d.name}</li>
              ))}
            </ul>
            <Link className="btn" to="/diagnostics">{t('Diagnostic Services')}</Link>
          </div>
        </div>
      </Section>

      <PackagesSectionPreview />

      <Section tone="x-dark">
        <h2>{t('Planning your visit?')}</h2>
        <p className="lead">Straightforward guidance for patients, families and visitors.</p>
        <div className="x-chips">
          {Object.entries(HELP).map(([k, v]) => (
            <Link key={k} to={`/patients/${k}`}><Icon name={v[1]} />{v[0]}</Link>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader title="News & Events" to="/news" />
        <div className="grid">
          {db.news.slice(0, 3).map((n) => <NewsCard key={n.id} item={n} />)}
        </div>
      </Section>

      <EmergencyBanner />
    </>
  );
}

function PackagesSectionPreview() {
  const { db, setDialogContent, closeDialog } = useHospital();
  const enquire = (pack) =>
    setDialogContent(
      <>
        <h2 style={{ marginBottom: 16 }}>Package enquiry</h2>
        <MessageForm type="Package enquiry" topics={[pack.name]} />
        <button type="button" className="btn out mt" onClick={closeDialog}>Close</button>
      </>
    );

  return (
    <Section tone="mint">
      <SectionHeader title="Health Packages" to="/packages" />
      <div className="grid">
        {db.packages.slice(0, 3).map((p) => <PackCard key={p.id} pack={p} onEnquire={enquire} />)}
      </div>
    </Section>
  );
}

export function AboutPage() {
  const { db } = useHospital();
  const heroSrc = db.site.heroImage || 'images/hospital/hero.jpg';
  return (
    <>
      <PageIntro title="About Hospital" lead="A multispeciality hospital concept built around clear, respectful and coordinated care." />
      <Section>
        <div className="two">
          <div>
            <h2>Who we are</h2>
            <p className="lead">
              {db.site.name} brings outpatient consultation, inpatient care and diagnostics together, so patients can move through their care with less confusion.
            </p>
            <h3 className="mt">Our mission</h3>
            <p>To provide safe, compassionate and understandable care.</p>
            <h3 className="mt">Our vision</h3>
            <p>To be a hospital that families feel confident turning to.</p>
          </div>
          <div className="art">
            <SmartImg src={heroSrc} alt={`${db.site.name} building exterior`} />
          </div>
        </div>
      </Section>
      <Section tone="mint">
        <h2>Our values and philosophy</h2>
        <div className="grid four">
          {[
            ['heart', 'Compassion', 'We treat people, not only conditions.'],
            ['message-circle', 'Clarity', 'We explain care in plain language.'],
            ['shield-lock', 'Privacy', 'We protect patient information.'],
            ['users', 'Teamwork', 'We coordinate across departments.'],
          ].map(([icon, title, desc]) => (
            <div className="card" key={title}>
              <div className="body">
                <span className="ico"><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <h2>Inside the hospital</h2>
        <p className="lead">Take a look inside our reception, wards, laboratories, imaging and surgical care areas.</p>
        <div className="grid">
          {[
            ['lobby', 'Reception'],
            ['ward', 'Patient room'],
            ['lab', 'Laboratory'],
            ['scan', 'Imaging'],
            ['theatre', 'Operation theatre'],
            ['shelf', 'Pharmacy'],
          ].map(([kind, label]) => {
            const img = getSceneImage(kind, label);
            return (
              <div className="card" key={kind}>
                <div className="shot"><SmartImg src={img.src} alt={label} pos={img.pos} /></div>
                <div className="body"><h3>{label}</h3></div>
              </div>
            );
          })}
        </div>
      </Section>
      <Section tone="sky">
        <div className="grid">
          <div className="panel"><h3>Leadership</h3><p>Names, photographs and messages will be added after approval.</p></div>
          <div className="panel"><h3>Medical team</h3><p>Doctors, nurses, technicians and support staff work together around each patient.</p></div>
          <div className="panel"><h3>Quality and safety</h3><p>The hospital will describe its verified infection control, medicine safety and patient identification practices here.</p></div>
        </div>
        <p className="info mt"><b>Accreditation:</b> {db.site.accreditation}</p>
      </Section>
    </>
  );
}

export function DepartmentsPage() {
  const { db } = useHospital();
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('');
  const groups = useMemo(() => [...new Set(db.departments.map((d) => d.group))], [db.departments]);
  const filtered = db.departments.filter(
    (d) => (!group || d.group === group) && `${d.name} ${d.intro} ${d.services.join(' ')}`.toLowerCase().includes(q.trim().toLowerCase())
  );

  return (
    <>
      <PageIntro title="Departments" lead="Search our specialities, services and doctors." />
      <Section>
        <h2 className="sr-only">Department Directory</h2>
        <div className="filters" style={{ marginTop: 0 }}>
          <label>Search<input type="search" value={q} onChange={(e) => setQ(e.target.value)} /></label>
          <label>
            Category
            <select value={group} onChange={(e) => setGroup(e.target.value)}>
              <option value="">All categories</option>
              {groups.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </label>
        </div>
        <p className="small mt">{filtered.length} found</p>
        <div className="grid" style={{ marginTop: 12 }}>
          {filtered.length ? filtered.map((d) => <DepartmentCard key={d.id} dept={d} />) : <p>Nothing matches. Try another search.</p>}
        </div>
      </Section>
    </>
  );
}

export function DepartmentDetailPage() {
  const { id } = useParams();
  const { db, byId, t } = useHospital();
  const dept = byId('departments', id);
  if (!dept) return <NotFoundPage />;
  const docs = db.doctors.filter((x) => x.dept === id);
  const img = dept.image ? { src: dept.image, pos: 'center' } : getSceneImage(DEPT_SCENE[dept.name] || 'lobby', dept.name);

  return (
    <>
      <PageIntro title={dept.name} lead={dept.intro} />
      <Section>
        <div className="two">
          <div className="art"><SmartImg src={img.src} alt={dept.name} pos={img.pos} /></div>
          <div>
            <h2>Available services</h2>
            <ul className="x-list">
              {dept.services.map((s) => <li key={s}><Icon name="circle-check" />{s}</li>)}
            </ul>
            <p className="small">Sample services. The hospital must confirm what it provides.</p>
            <Link className="btn mt" to={`/book?dept=${dept.id}`}>{t('Book Appointment')}</Link>
          </div>
        </div>
      </Section>
      <Section tone="mint">
        <h2>Related doctors</h2>
        <div className="grid four">
          {docs.length ? docs.map((d) => <DoctorCard key={d.id} doc={d} />) : <p>No doctors are listed yet. Please call reception.</p>}
        </div>
      </Section>
    </>
  );
}

export function DoctorsPage() {
  const { db, isToday } = useHospital();
  const [q, setQ] = useState('');
  const [dept, setDept] = useState('');
  const [avail, setAvail] = useState('');
  const [sort, setSort] = useState('az');

  const filtered = useMemo(() => {
    const out = db.doctors
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q.trim().toLowerCase()) &&
          (!dept || d.dept === dept) &&
          (!avail || (avail === 'today' ? isToday(d) : d.status === 'Available'))
      )
      .sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'za') out.reverse();
    return out;
  }, [db.doctors, q, dept, avail, sort, isToday]);

  return (
    <>
      <PageIntro title="Find a Doctor" lead="All profiles in this demo are fictional samples." />
      <Section>
        <h2 className="sr-only">Doctor Directory</h2>
        <div className="filters" style={{ marginTop: 0 }}>
          <label>Doctor name<input type="search" value={q} onChange={(e) => setQ(e.target.value)} /></label>
          <label>
            Speciality
            <select value={dept} onChange={(e) => setDept(e.target.value)}>
              <option value="">All specialities</option>
              {db.departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </label>
          <label>
            Availability
            <select value={avail} onChange={(e) => setAvail(e.target.value)}>
              <option value="">Any</option>
              <option value="today">Consulting today</option>
              <option value="ok">Accepting requests</option>
            </select>
          </label>
          <label>
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="az">Name A–Z</option>
              <option value="za">Name Z–A</option>
            </select>
          </label>
        </div>
        <p className="small mt">{filtered.length} found</p>
        <div className="grid four" style={{ marginTop: 12 }}>
          {filtered.length ? filtered.map((d) => <DoctorCard key={d.id} doc={d} />) : <p>Nothing matches. Try another search.</p>}
        </div>
      </Section>
    </>
  );
}

export function DoctorDetailPage() {
  const { id } = useParams();
  const { byId, deptName, openDates, t } = useHospital();
  const doc = byId('doctors', id);
  if (!doc) return <NotFoundPage />;
  const free = doc.status === 'Available' ? openDates(doc, 3) : [];

  return (
    <>
      <PageIntro title={doc.name} lead={deptName(doc.dept)} />
      <Section>
        <div className="x-profile">
          <div className="face">
            <SmartImg src={getDoctorImage(doc)} alt={doc.name} pos="center top" fallbackIcon="user" />
          </div>
          <div>
            <div className="row">
              <span className="tag y">Sample profile</span>
              <DocTag doc={doc} />
            </div>
            <h2 className="mt">About the doctor</h2>
            <p className="lead">{doc.bio}</p>
            <dl className="x-sum mt">
              {[
                ['Speciality', deptName(doc.dept)],
                ['Qualification', doc.qual],
                ['Experience', doc.exp],
                ['Languages', doc.langs],
              ].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
          <aside className="panel">
            <h2 style={{ fontSize: '1.3rem' }}>Consultation schedule</h2>
            <div className="x-week">
              {DAYS.map((day) => <span key={day} className={doc.days.includes(day) ? 'yes' : ''}>{day}</span>)}
            </div>
            <p><b>{t12(doc.start)} – {t12(doc.end)}</b></p>
            {free.length ? (
              <>
                <p className="small mt">Next dates with open times</p>
                <ul className="dots">
                  {free.map((d) => <li key={d}>{dayOf(d)}, {niceDate(d)}</li>)}
                </ul>
                <Link className="btn mt" style={{ width: '100%' }} to={`/book?doctor=${doc.id}`}>{t('Book Appointment')}</Link>
              </>
            ) : (
              <p className="info mt">This doctor is not accepting requests at the moment.</p>
            )}
          </aside>
        </div>
      </Section>
    </>
  );
}

export function FacilitiesPage() {
  const { db } = useHospital();
  return (
    <>
      <PageIntro title="Facilities" lead="Every facility and its availability must be verified by the hospital before launch." />
      <Section>
        <h2 className="sr-only">Hospital Facilities List</h2>
        <div className="grid" style={{ marginTop: 0 }}>
          {db.facilities.filter((f) => f.visible === 'Yes').map((f) => {
            const img = f.image ? { src: f.image, pos: 'center' } : getSceneImage(f.scene, f.name);
            return (
              <div className="card h" key={f.id}>
                <div className="shot"><SmartImg src={img.src} alt={f.name} pos={img.pos} /></div>
                <div className="body">
                  <h3><Icon name={f.icon} /> {f.name}</h3>
                  <p>{f.text}</p>
                  <span className="tag">{f.availability}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}

export function DiagnosticsPage() {
  const { db } = useHospital();
  return (
    <>
      <PageIntro title="Diagnostic Services" lead="Laboratory and imaging support for your doctor’s advice." />
      <Section>
        <h2 className="sr-only">Available Diagnostic Tests</h2>
        <div className="grid four" style={{ marginTop: 0 }}>
          {db.diagnostics.map((d) => (
            <div className="card h" key={d.id}>
              <div className="body">
                <span className="ico"><Icon name={d.icon} /></span>
                <h3>{d.name}</h3>
                <p>{d.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="mint">
        <div className="two top">
          <div>
            <h2>Before you visit</h2>
            <ul className="dots" style={{ marginTop: 14 }}>
              <li>Service timings: to be confirmed by the laboratory.</li>
              <li>Home sample collection: ask whether it is available.</li>
              <li>Carry your doctor’s request and photo identification.</li>
              <li>Collect reports with your receipt, or through the secure portal.</li>
            </ul>
            <p className="mt">Laboratory: <a href={telHref(db.site.lab)}><b>{db.site.lab}</b></a></p>
            <Link className="btn out mt" to="/portal">Open patient portal</Link>
          </div>
          <div>
            <h2 style={{ marginBottom: 16 }}>Test enquiry</h2>
            <MessageForm type="Test enquiry" topics={db.diagnostics.map((d) => d.name)} />
          </div>
        </div>
      </Section>
    </>
  );
}

export function PackagesPage() {
  const { db, setDialogContent, closeDialog } = useHospital();
  const enquire = (pack) =>
    setDialogContent(
      <>
        <h2 style={{ marginBottom: 16 }}>Package enquiry</h2>
        <MessageForm type="Package enquiry" topics={[pack.name]} />
        <button type="button" className="btn out mt" onClick={closeDialog}>Close</button>
      </>
    );

  return (
    <>
      <PageIntro title="Health Packages" lead="Sample packages. The hospital’s medical team must approve the tests and prices." />
      <Section>
        <h2 className="sr-only">Available Health Packages</h2>
        <div className="grid" style={{ marginTop: 0 }}>
          {db.packages.map((p) => <PackCard key={p.id} pack={p} onEnquire={enquire} />)}
        </div>
        <p className="info mt">Screening does not replace a doctor’s advice and cannot detect every condition.</p>
      </Section>
      <Section tone="sky">
        <h2 style={{ marginBottom: 18 }}>Package enquiry</h2>
        <MessageForm type="Package enquiry" topics={db.packages.map((p) => p.name)} />
      </Section>
    </>
  );
}

export function PatientsPage() {
  const { id = 'new' } = useParams();
  const { db } = useHospital();
  const guide = HELP[id];
  if (!guide) return <NotFoundPage />;
  const extra = {
    insurance: `TPA desk: ${db.site.tpa}`,
    visitors: `Visiting hours: ${db.site.visiting}`,
    rights: db.site.grievance,
  }[id];

  return (
    <>
      <PageIntro title="Patient Information" lead="Practical guidance for each part of your visit. Final policies must come from the hospital." />
      <Section>
        <div className="row">
          {Object.entries(HELP).map(([k, v]) => (
            <Link key={k} className={`btn ${k === id ? '' : 'out'}`} to={`/patients/${k}`}>
              <Icon name={v[1]} />{v[0]}
            </Link>
          ))}
        </div>
        <h2 className="mt">{guide[0]}</h2>
        {extra && <p className="info mt">{extra}</p>}
        {Object.entries(guide[2]).map(([heading, items], idx) => (
          <details key={heading} open={idx === 0}>
            <summary>{heading}</summary>
            <div>
              <ul className="dots">
                {items.map((x, i) => <li key={i}>{x}</li>)}
              </ul>
            </div>
          </details>
        ))}
      </Section>
    </>
  );
}

export function ContactPage() {
  const { db, waLink, directionsLink } = useHospital();
  const s = db.site;
  return (
    <>
      <PageIntro title="Contact Us" lead="Reach reception, appointments or the emergency desk." />
      <Section>
        <div className="two top">
          <div className="panel">
            <h2>{s.name} {s.type}</h2>
            {[
              ['Address', s.address],
              ['Reception and appointments', s.phone],
              ['Emergency', s.emergency],
              ['Laboratory', s.lab],
              ['TPA desk', s.tpa],
              ['Email', s.email],
              ['Hours', s.hours],
            ].map(([k, v]) => (
              <p key={k} style={{ padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                <b>{k}:</b> {v}
              </p>
            ))}
            <div className="row mt">
              <a className="btn" href={directionsLink()} target="_blank" rel="noreferrer"><Icon name="navigation" />Get directions</a>
              <a className="btn out" href={telHref(s.phone)}>Call</a>
              <a className="btn out" href={waLink('Hello, I have a general enquiry.')} target="_blank" rel="noreferrer">
                <Icon name="brand-whatsapp" />WhatsApp
              </a>
            </div>
          </div>
          <MessageForm
            type="General enquiry"
            topics={['General question', 'Appointment help', 'Billing estimate', 'Insurance or TPA', 'Admission', 'Other']}
          />
        </div>
        <iframe
          className="map"
          title="Hospital location"
          loading="lazy"
          src={`https://www.google.com/maps?q=${encodeURIComponent(s.map)}&output=embed`}
        />
      </Section>
    </>
  );
}

export function EmergencyPage() {
  const { db, directionsLink } = useHospital();
  return (
    <>
      <PageIntro title="Emergency Support" lead="Call first. Do not use website forms or WhatsApp in an emergency." />
      <EmergencyBanner />
      <Section>
        <div className="grid">
          <div className="panel"><h3>Emergency desk</h3><p>{db.site.emergency}<br />{db.site.emergencyHours}</p></div>
          <div className="panel"><h3>Ambulance</h3><p>Hospital ambulance: {db.site.ambulance}<br />National emergency number: 112</p></div>
          <div className="panel">
            <h3>Emergency entrance</h3>
            <p>{db.site.address}</p>
            <a className="btn mt" href={directionsLink()} target="_blank" rel="noreferrer">Get directions</a>
          </div>
        </div>
      </Section>
    </>
  );
}

export function FeedbackPage() {
  const { db } = useHospital();
  return (
    <>
      <PageIntro title="Feedback & Complaints" lead="Tell us what went well and what we should improve." />
      <Section>
        <div className="two top">
          <div>
            <h2>Your voice matters</h2>
            <p className="lead">
              Feedback goes to the hospital team and is not published. Genuine testimonials should appear only with the patient’s consent.
            </p>
            <p className="info mt"><b>Grievance contact:</b> {db.site.grievance}</p>
          </div>
          <MessageForm
            type="Feedback"
            topics={['Appreciation', 'Suggestion', 'Doctor or nursing care', 'Billing', 'Cleanliness', 'Complaint']}
            showRating
          />
        </div>
      </Section>
    </>
  );
}

export function FaqPage() {
  return (
    <>
      <PageIntro title="Frequently Asked Questions" lead="Quick answers before your visit." />
      <Section>
        {FAQ.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <div><p>{a}</p></div>
          </details>
        ))}
      </Section>
    </>
  );
}

export function CareersPage() {
  return (
    <>
      <PageIntro title="Careers" lead="Register your interest in working with the hospital." />
      <Section>
        <div className="two top">
          <div>
            <h2>Work with us</h2>
            <p className="lead">Verified vacancies will be listed here. The live version should accept CVs through secure file storage.</p>
          </div>
          <MessageForm
            type="Job application"
            topics={['Doctor', 'Nursing', 'Laboratory or imaging', 'Administration', 'Support services']}
          />
        </div>
      </Section>
    </>
  );
}

export function NewsPage() {
  const { db } = useHospital();
  return (
    <>
      <PageIntro title="News & Events" lead="Announcements, health awareness and events." />
      <Section>
        <h2 className="sr-only">Latest Announcements and Articles</h2>
        <div className="grid" style={{ marginTop: 0 }}>
          {db.news.map((n) => <NewsCard key={n.id} item={n} />)}
        </div>
        <p className="info mt"><b>Blood donation:</b> contact the hospital to ask whether donation services are available.</p>
      </Section>
    </>
  );
}

export function ArticlePage() {
  const { id } = useParams();
  const { byId } = useHospital();
  const item = byId('news', id);
  if (!item) return <NotFoundPage />;
  return (
    <>
      <PageIntro title={item.name} lead={`${item.type} · ${niceDate(item.date)}`} />
      <Section>
        <p style={{ maxWidth: 720, fontSize: '1.05rem' }}>{item.text}</p>
        <Link className="btn out mt" to="/news">Back to news</Link>
      </Section>
    </>
  );
}

export function SitemapPage() {
  const links = [
    ...NAV,
    ['/book', 'Book Appointment'],
    ['/diagnostics', 'Diagnostics'],
    ['/packages', 'Health Packages'],
    ['/patients/new', 'Patient Information'],
    ['/emergency', 'Emergency'],
    ['/feedback', 'Feedback'],
    ['/news', 'News'],
    ['/careers', 'Careers'],
    ['/faq', 'FAQ'],
    ['/portal', 'Patient Portal'],
  ];
  return (
    <>
      <PageIntro title="Sitemap" lead="All public pages." />
      <Section>
        <ul className="dots">
          {links.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
        </ul>
      </Section>
    </>
  );
}

export function LegalPage({ docKey }) {
  const entry = LEGAL[docKey];
  if (!entry) return <NotFoundPage />;
  const [title, paras] = entry;
  return (
    <>
      <PageIntro title={title} lead="Sample text. Have it reviewed before launch." />
      <Section>
        {paras.map((p, i) => <p key={i} style={{ marginBottom: 14, maxWidth: 760 }}>{p}</p>)}
      </Section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageIntro title="Page not found" lead="This page may have moved or been removed." />
      <Section>
        <Link className="btn" to="/">Go to home page</Link>
      </Section>
    </>
  );
}
