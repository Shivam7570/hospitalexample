import React, { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useHospital } from '../context/HospitalContext';
import {
  addDays, badPhone, dayOf, getDoctorImage, isLiveAppt, mobileDigits, niceDate, t12, todayStr, uid,
} from '../data/hospitalData';
import { Icon, PageIntro, Section, SmartImg } from '../components/Shared';

const STEPS = ['Doctor', 'Date and time', 'Patient', 'Review'];

export default function BookPage() {
  const { db, updateDb, byId, deptName, slotTaken, slotsFor, openDates, waLink, toast, t } = useHospital();
  const [params] = useSearchParams();
  const initialDoc = byId('doctors', params.get('doctor'));
  const initialDept = initialDoc?.dept || params.get('dept') || '';

  const [step, setStep] = useState(1);
  const [dept, setDept] = useState(initialDept);
  const [doctorId, setDoctorId] = useState(initialDoc?.id || '');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [type, setType] = useState('OPD');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);
  const [err, setErr] = useState('');
  const [bookedRef, setBookedRef] = useState(null);

  const [cancelRef, setCancelRef] = useState('');
  const [cancelPhone, setCancelPhone] = useState('');
  const [cancelErr, setCancelErr] = useState('');
  const bookedBox = useRef(null);

  const deptDoctors = useMemo(
    () => db.doctors.filter((d) => d.dept === dept && d.status === 'Available'),
    [db.doctors, dept]
  );
  const selectedDoc = byId('doctors', doctorId);
  const nextDates = useMemo(() => openDates(selectedDoc, 6), [openDates, selectedDoc]);
  const daySlots = useMemo(() => slotsFor(selectedDoc, date), [slotsFor, selectedDoc, date]);

  const handleDeptChange = (val) => {
    setDept(val);
    setDoctorId('');
    setDate('');
    setSlot('');
    setErr('');
  };

  const handleDoctorChange = (val) => {
    setDoctorId(val);
    setDate('');
    setSlot('');
    setErr('');
  };

  const goNext = () => {
    setErr('');
    if (step === 1 && !selectedDoc) return setErr('Select a department and doctor.');
    if (step === 2) {
      if (!date || date < todayStr() || date > addDays(60)) return setErr('Choose a date within the next 60 days.');
      if (!slot) return setErr('Choose an available time.');
    }
    if (step === 3) {
      if (name.trim().length < 2) return setErr('Enter the patient’s full name.');
      if (badPhone(phone)) return setErr('Enter a valid 10-digit Indian mobile number.');
      if (email && !/^\S+@\S+\.\S+$/.test(email)) return setErr('Enter a valid email address.');
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 4) return goNext();
    if (!selectedDoc) { setStep(1); return setErr('Select a department and doctor.'); }
    if (!date || date < todayStr() || date > addDays(60)) { setStep(2); return setErr('Choose a date within the next 60 days.'); }
    if (!slot || !slotsFor(selectedDoc, date).includes(slot)) { setStep(2); return setErr('Choose an available time.'); }
    if (slotTaken(selectedDoc.id, date, slot)) { setStep(2); setSlot(''); return setErr('That time has just been requested. Choose another.'); }
    const digits = mobileDigits(phone);
    if (db.appointments.some((a) => a.phone === digits && a.doctor === selectedDoc.id && a.date === date && isLiveAppt(a))) {
      setStep(2);
      return setErr('This mobile number already has a request with this doctor on this date.');
    }
    if (!consent) return setErr('Please give your consent to continue.');

    const ref = `CC-${todayStr().slice(2).replace(/-/g, '')}-${uid().slice(0, 5).toUpperCase()}`;
    updateDb((prev) => ({
      ...prev,
      appointments: [
        {
          id: uid(), ref, name: name.trim(), phone: digits, email: email.trim(),
          dept: selectedDoc.dept, doctor: selectedDoc.id, date, slot, type, note: note.trim(), status: 'Pending',
        },
        ...prev.appointments,
      ],
    }), `New appointment request ${ref}`);

    setBookedRef({ ref, doctor: selectedDoc.name, date, slot });
    setTimeout(() => bookedBox.current?.focus(), 0);
  };

  const handleCancel = (e) => {
    e.preventDefault();
    const digits = mobileDigits(cancelPhone);
    const found = db.appointments.find(
      (a) => a.ref.toLowerCase() === cancelRef.trim().toLowerCase() && a.phone === digits
    );
    if (!found) return setCancelErr('No request matches this reference and mobile number.');
    if (!isLiveAppt(found)) return setCancelErr(`This appointment is already ${found.status.toLowerCase()}.`);
    setCancelErr('');
    updateDb((prev) => ({
      ...prev,
      appointments: prev.appointments.map((a) => (a.id === found.id ? { ...a, status: 'Cancellation requested' } : a)),
    }), `Cancellation requested for ${found.ref}`);
    setCancelRef('');
    setCancelPhone('');
    toast('Cancellation request sent');
  };

  const summaryRows = [
    ['Department', dept ? deptName(dept) : ''],
    ['Doctor', selectedDoc?.name || ''],
    ['Date', date ? niceDate(date) : ''],
    ['Time', slot ? t12(slot) : ''],
  ];

  return (
    <>
      <PageIntro
        title="Request an appointment"
        lead="Choose a preferred time. The hospital will check availability and confirm."
      />
      <Section>
        <p className="warn">
          <Icon name="alert-triangle" />
          <span>{t('Online appointment requests are not intended for medical emergencies.')} Call 112.</span>
        </p>

        <div className="x-book">
          {bookedRef ? (
            <div className="panel" tabIndex={-1} ref={bookedBox}>
              <span className="ico"><Icon name="calendar-check" /></span>
              <h2 className="mt">Request received</h2>
              <p className="mt">Reference number</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--ink)' }}>{bookedRef.ref}</p>
              <p className="mt">
                {bookedRef.doctor}<br />
                {niceDate(bookedRef.date)}, {t12(bookedRef.slot)}
              </p>
              <p className="info mt">
                <b>Status: Pending.</b> This is not a confirmed appointment. The hospital must check the schedule and confirm it.
              </p>
              <a
                className="btn mt"
                href={waLink(`Hello, I submitted an appointment request. Reference: ${bookedRef.ref}`)}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="brand-whatsapp" />Send reference on WhatsApp
              </a>
            </div>
          ) : (
            <form className="panel" onSubmit={handleSubmit} noValidate>
              <ol className="x-steps">
                {STEPS.map((label, i) => (
                  <li
                    key={label}
                    className={i + 1 < step ? 'past' : ''}
                    aria-current={i + 1 === step ? 'step' : undefined}
                  >
                    {i + 1}. {label}
                  </li>
                ))}
              </ol>

              {step === 1 && (
                <fieldset>
                  <legend>Who would you like to see?</legend>
                  <div className="form">
                    <label>
                      Department
                      <select value={dept} onChange={(e) => handleDeptChange(e.target.value)}>
                        <option value="">Select</option>
                        {db.departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                      </select>
                    </label>
                    <label>
                      Doctor
                      <select value={doctorId} onChange={(e) => handleDoctorChange(e.target.value)}>
                        <option value="">
                          {!dept ? 'Select a department first' : deptDoctors.length ? 'Select' : 'No doctor available'}
                        </option>
                        {deptDoctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                      </select>
                    </label>
                  </div>
                  {selectedDoc && (
                    <div className="x-pick">
                      <SmartImg src={getDoctorImage(selectedDoc)} alt={selectedDoc.name} pos="center top" fallbackIcon="user" />
                      <div>
                        <h3>{selectedDoc.name}</h3>
                        <p className="small">{selectedDoc.days.join(', ')}, {t12(selectedDoc.start)} – {t12(selectedDoc.end)}</p>
                        <span className="tag y">Sample profile</span>
                      </div>
                    </div>
                  )}
                </fieldset>
              )}

              {step === 2 && (
                <fieldset>
                  <legend>When suits you?</legend>
                  <b className="small">Next available dates</b>
                  <div className="x-dates">
                    {nextDates.length ? nextDates.map((d) => (
                      <button
                        key={d}
                        type="button"
                        aria-pressed={d === date}
                        onClick={() => { setDate(d); setSlot(''); setErr(''); }}
                      >
                        <small>{dayOf(d)}</small>
                        {niceDate(d).replace(/ \d{4}$/, '')}
                      </button>
                    )) : <p className="small">Select a doctor first.</p>}
                  </div>
                  <label>
                    Or choose another date
                    <input
                      type="date"
                      min={todayStr()}
                      max={addDays(60)}
                      value={date}
                      onChange={(e) => { setDate(e.target.value); setSlot(''); setErr(''); }}
                    />
                  </label>
                  <div className="mt">
                    <b className="small">Preferred time</b>
                    <div aria-live="polite">
                      {!selectedDoc || !date ? (
                        <p className="small">
                          {selectedDoc ? `Consults on ${selectedDoc.days.join(', ')}. ` : ''}
                          Select a doctor and date to see times.
                        </p>
                      ) : daySlots.length ? (
                        <div className="slots">
                          {daySlots.map((s) => {
                            const disabled = slotTaken(selectedDoc.id, date, s);
                            return (
                              <label key={s}>
                                <input
                                  type="radio"
                                  name="slot"
                                  value={s}
                                  disabled={disabled}
                                  checked={slot === s}
                                  onChange={() => { setSlot(s); setErr(''); }}
                                />
                                <span>{t12(s)}</span>
                              </label>
                            );
                          })}
                        </div>
                      ) : (
                        <p className="small">
                          No times on this date. {selectedDoc.name} consults on {selectedDoc.days.join(', ')}.
                        </p>
                      )}
                    </div>
                  </div>
                </fieldset>
              )}

              {step === 3 && (
                <fieldset>
                  <legend>Patient details</legend>
                  <div className="form">
                    <label>
                      Patient full name
                      <input value={name} onChange={(e) => { setName(e.target.value); setErr(''); }} autoComplete="name" />
                    </label>
                    <label>
                      Mobile number
                      <input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setErr(''); }} autoComplete="tel" />
                    </label>
                    <label>
                      Email (optional)
                      <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setErr(''); }} autoComplete="email" />
                    </label>
                    <label>
                      Appointment type
                      <select value={type} onChange={(e) => setType(e.target.value)}>
                        <option value="OPD">OPD</option>
                        <option value="Follow-up">Follow-up</option>
                      </select>
                    </label>
                    <label className="full">
                      Short enquiry (optional)
                      <textarea rows={2} maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} />
                    </label>
                    <p className="small full">Please do not include reports or detailed medical history.</p>
                  </div>
                </fieldset>
              )}

              {step === 4 && (
                <fieldset>
                  <legend>Check your request</legend>
                  <dl className="x-sum">
                    {[...summaryRows, ['Patient', name], ['Mobile', phone], ['Type', type]].map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v || 'Not selected'}</dd></div>
                    ))}
                  </dl>
                  <label className="mt">
                    <input type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setErr(''); }} />{' '}
                    I agree that the hospital may use these details to manage my request.
                  </label>
                </fieldset>
              )}

              {err && <p className="err mt" role="alert">{err}</p>}
              <div className="row between mt">
                {step > 1 && (
                  <button type="button" className="btn out" onClick={() => { setErr(''); setStep((s) => s - 1); }}>
                    Back
                  </button>
                )}
                {step < 4 ? (
                  <button type="button" className="btn" style={{ marginLeft: 'auto' }} onClick={goNext}>
                    Continue
                  </button>
                ) : (
                  <button type="submit" className="btn" style={{ marginLeft: 'auto' }}>
                    Submit request
                  </button>
                )}
              </div>
            </form>
          )}

          <aside>
            <div className="panel">
              <h2 style={{ fontSize: '1.25rem' }}>Your request</h2>
              <dl className="x-sum">
                {summaryRows.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v || 'Not selected'}</dd></div>
                ))}
              </dl>
              <p className="small mt">A request stays pending until the hospital confirms it.</p>
            </div>

            <form className="panel form mt" onSubmit={handleCancel} noValidate>
              <h2 className="full" style={{ fontSize: '1.25rem' }}>Cancel a request</h2>
              <label className="full">
                Reference number
                <input value={cancelRef} onChange={(e) => { setCancelRef(e.target.value); setCancelErr(''); }} />
              </label>
              <label className="full">
                Mobile number
                <input type="tel" value={cancelPhone} onChange={(e) => { setCancelPhone(e.target.value); setCancelErr(''); }} />
              </label>
              {cancelErr && <p className="err full" role="alert">{cancelErr}</p>}
              <button type="submit" className="btn out full">Request cancellation</button>
            </form>
          </aside>
        </div>
      </Section>
    </>
  );
}
