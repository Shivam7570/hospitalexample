import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useHospital } from '../context/HospitalContext';
import { isLiveAppt, mobileDigits, niceDate, statusTone, t12, todayStr } from '../data/hospitalData';
import { Icon, PageIntro, Section } from '../components/Shared';

export default function PortalPage() {
  const { db, updateDb, patient, setPatient, docName, deptName, toast, setDialogContent, closeDialog } = useHospital();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loginErr, setLoginErr] = useState('');
  const [tab, setTab] = useState('Overview');
  const [pName, setPName] = useState(patient?.name || '');
  const [pEmail, setPEmail] = useState(patient?.email || '');
  const [profileErr, setProfileErr] = useState('');

  const openReset = () =>
    setDialogContent(
      <>
        <h2>Password reset</h2>
        <p className="mt">
          The live system will send a one-time code to the registered mobile number. This demo does not send messages.
        </p>
        <button type="button" className="btn mt" onClick={closeDialog}>Close</button>
      </>
    );

  const openDoc = (label) =>
    setDialogContent(
      <>
        <span className="tag y">SAMPLE - NOT A REAL RECORD</span>
        <h2 className="mt">{label}</h2>
        <p className="mt">Patient: {patient?.name}</p>
        <p>Real records will open here only after secure login and an access check.</p>
        <button type="button" className="btn mt" onClick={closeDialog}>Close</button>
      </>
    );

  if (!patient) {
    const handleLogin = (e) => {
      e.preventDefault();
      if (mobileDigits(phone) !== '9000000001' || password !== 'demo123') {
        return setLoginErr('Those demo details are not correct.');
      }
      const next = { name: 'Sample Patient', phone: '9000000001', email: 'patient@example.com' };
      setPatient(next);
      setPName(next.name);
      setPEmail(next.email);
      setLoginErr('');
    };

    return (
      <>
        <PageIntro title="Patient Portal" lead="Demo login with mock patient data only." />
        <Section>
          <div className="two top">
            <form className="panel form" onSubmit={handleLogin} noValidate>
              <h2 className="full">Patient login</h2>
              <label className="full">
                Mobile number
                <input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setLoginErr(''); }} autoComplete="username" />
              </label>
              <label className="full">
                Password
                <input type="password" value={password} onChange={(e) => { setPassword(e.target.value); setLoginErr(''); }} autoComplete="current-password" />
              </label>
              {loginErr && <p className="err full" role="alert">{loginErr}</p>}
              <button type="submit" className="btn full">Log in</button>
              <button type="button" className="full" style={{ color: 'var(--blue)', fontWeight: 600 }} onClick={openReset}>
                Forgot password?
              </button>
            </form>
            <div className="info">
              <b>Demo details</b><br />
              Mobile: 9000000001<br />
              Password: demo123
              <p className="mt">The live portal needs server-side login and access checks before it can hold real records.</p>
            </div>
          </div>
        </Section>
      </>
    );
  }

  const mine = db.appointments.filter((a) => a.phone === patient.phone);
  const up = mine.filter((a) => a.date >= todayStr() && isLiveAppt(a)).sort((a, b) => (a.date + a.slot).localeCompare(b.date + b.slot));
  const old = mine.filter((a) => !up.includes(a));
  const nextAppt = up[0];

  const cancelAppt = (a) => {
    if (!window.confirm(`Request cancellation of ${a.ref}?`)) return;
    updateDb((prev) => ({
      ...prev,
      appointments: prev.appointments.map((x) => (x.id === a.id ? { ...x, status: 'Cancellation requested' } : x)),
    }), `Cancellation requested for ${a.ref}`);
    toast('Cancellation request sent');
  };

  const renderTable = (rows, withAction) => (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            <th>Reference</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Status</th>
            {withAction && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {rows.length ? rows.map((x) => (
            <tr key={x.id}>
              <td data-label="Reference">{x.ref}</td>
              <td data-label="Doctor">{docName(x.doctor)}<br /><small>{deptName(x.dept)}</small></td>
              <td data-label="Date">{niceDate(x.date)}, {t12(x.slot)}</td>
              <td data-label="Status"><span className={`tag ${statusTone(x.status)}`}>{x.status}</span></td>
              {withAction && (
                <td data-label="Action">
                  {x.status !== 'Cancellation requested' && (
                    <button type="button" className="btn sm out" onClick={() => cancelAppt(x)}>
                      Request cancellation
                    </button>
                  )}
                </td>
              )}
            </tr>
          )) : <tr><td colSpan={withAction ? 5 : 4}>Nothing to show.</td></tr>}
        </tbody>
      </table>
    </div>
  );

  const saveProfile = (e) => {
    e.preventDefault();
    if (pName.trim().length < 2) return setProfileErr('Enter your name.');
    setProfileErr('');
    setPatient({ ...patient, name: pName.trim(), email: pEmail.trim() });
    toast('Profile saved');
  };

  const tabNames = ['Overview', 'Appointments', 'Records', 'Billing', 'Profile'];

  return (
    <>
      <PageIntro title="Patient Portal" lead={`Welcome, ${patient.name}.`} />
      <Section>
        <p className="x-note">Demo portal with mock data. Do not add real patient records.</p>
        <div className="row between" style={{ marginBottom: 24 }}>
          <Link className="btn" to="/book">New appointment request</Link>
          <button type="button" className="btn out" onClick={() => setPatient(null)}>Log out</button>
        </div>

        <div className="x-tabs">
          {tabNames.map((k) => (
            <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>{k}</button>
          ))}
        </div>

        {tab === 'Overview' && (
          <>
            {nextAppt ? (
              <div className="x-next">
                <div>
                  <p>Next appointment</p>
                  <h2>{docName(nextAppt.doctor)}</h2>
                  <p>{niceDate(nextAppt.date)}, {t12(nextAppt.slot)} · {nextAppt.status}</p>
                </div>
                <button type="button" className="btn" onClick={() => setTab('Appointments')}>Manage</button>
              </div>
            ) : (
              <p className="info">You have no upcoming appointments.</p>
            )}
            <div className="stats">
              <div><b>{up.length}</b>Upcoming</div>
              <div><b>{old.length}</b>In history</div>
              <div><b>2</b>Sample records</div>
              <div><b>1</b>Sample invoice</div>
            </div>
          </>
        )}

        {tab === 'Appointments' && (
          <>
            <h2>Upcoming</h2>
            {renderTable(up, true)}
            <h2 className="mt">History</h2>
            {renderTable(old, false)}
          </>
        )}

        {tab === 'Records' && (
          <div className="grid" style={{ marginTop: 0 }}>
            <div className="panel">
              <span className="ico"><Icon name="microscope" /></span>
              <h3 className="mt">Laboratory report</h3>
              <p>Sample blood test report</p>
              <button type="button" className="btn sm out mt" onClick={() => openDoc('Laboratory report')}>View sample</button>
            </div>
            <div className="panel">
              <span className="ico"><Icon name="prescription" /></span>
              <h3 className="mt">Prescription</h3>
              <p>Sample prescription</p>
              <button type="button" className="btn sm out mt" onClick={() => openDoc('Prescription')}>View sample</button>
            </div>
          </div>
        )}

        {tab === 'Billing' && (
          <div className="grid" style={{ marginTop: 0 }}>
            <div className="panel">
              <span className="ico"><Icon name="receipt" /></span>
              <h3 className="mt">Invoice</h3>
              <p>Sample invoice. No payment is due.</p>
              <button type="button" className="btn sm out mt" onClick={() => openDoc('Invoice')}>View sample</button>
            </div>
          </div>
        )}

        {tab === 'Profile' && (
          <form className="panel form" onSubmit={saveProfile} noValidate style={{ maxWidth: 720 }}>
            <label>Name<input value={pName} onChange={(e) => { setPName(e.target.value); setProfileErr(''); }} /></label>
            <label>Email<input type="email" value={pEmail} onChange={(e) => setPEmail(e.target.value)} /></label>
            {profileErr && <p className="err full" role="alert">{profileErr}</p>}
            <div className="row full">
              <button type="submit" className="btn">Save profile</button>
              <button type="button" className="btn out" onClick={openReset}>Reset password</button>
            </div>
          </form>
        )}
      </Section>
    </>
  );
}
