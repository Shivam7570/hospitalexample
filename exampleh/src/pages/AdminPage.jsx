import React, { useMemo, useState } from 'react';
import { useHospital } from '../context/HospitalContext';
import {
  DAYS, ROLES, SCHEMA, SITE, TABS, addDays, dayOf, isLiveAppt, niceDate, splitList, statusTone, t12, todayStr, uid,
} from '../data/hospitalData';
import { Icon, PageIntro, Section } from '../components/Shared';

function RecordEditor({ kind, item, onClose }) {
  const { db, updateDb, toast } = useHospital();
  const fields = SCHEMA[kind];
  const initial = {};
  fields.forEach(([key, , type]) => {
    if (item) initial[key] = type === 'list' ? (item[key] || []).join(', ') : item[key] ?? '';
    else if (type === 'days') initial[key] = ['Mon'];
    else if (type === 'time') initial[key] = key === 'start' ? '10:00' : '13:00';
    else if (type === 'date') initial[key] = todayStr();
    else if (Array.isArray(type)) initial[key] = type[0];
    else initial[key] = '';
  });

  const [values, setValues] = useState(initial);
  const [err, setErr] = useState('');

  const setVal = (key, val) => { setValues((v) => ({ ...v, [key]: val })); setErr(''); };
  const toggleDay = (key, day) => {
    const cur = Array.isArray(values[key]) ? values[key] : [];
    setVal(key, cur.includes(day) ? cur.filter((x) => x !== day) : [...cur, day]);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const record = { id: item?.id || uid() };
    for (const [key, label, type] of fields) {
      if (type === 'list') record[key] = splitList(values[key]);
      else if (type === 'days') record[key] = values[key] || [];
      else record[key] = String(values[key] ?? '').trim();
      if ((key === 'name' || type === 'dept') && !record[key]) return setErr(`${label} is required.`);
      if (type === 'days' && !record[key].length) return setErr('Select at least one day.');
    }
    if (kind === 'doctors' && record.start >= record.end) return setErr('End time must be after start time.');
    if (kind === 'news' && !record.date) return setErr('Choose a date.');

    updateDb((prev) => {
      const exists = prev[kind].some((x) => x.id === record.id);
      return {
        ...prev,
        [kind]: exists ? prev[kind].map((x) => (x.id === record.id ? record : x)) : [...prev[kind], record],
      };
    }, `${item ? 'Updated' : 'Added'} ${record.name} in ${kind}`);
    toast('Saved');
    onClose();
  };

  return (
    <form className="form" onSubmit={handleSave} noValidate>
      <h2 className="full">{item ? 'Edit' : 'Add'} record</h2>
      {fields.map(([key, label, type]) => {
        if (type === 'days') {
          return (
            <div className="full" key={key}>
              <b className="small">{label}</b>
              <div className="row" style={{ marginTop: 6 }}>
                {DAYS.map((d) => (
                  <label key={d}>
                    <input
                      type="checkbox"
                      checked={(values[key] || []).includes(d)}
                      onChange={() => toggleDay(key, d)}
                    />{' '}
                    {d}
                  </label>
                ))}
              </div>
            </div>
          );
        }
        if (type === 'dept') {
          return (
            <label key={key}>
              {label}
              <select value={values[key]} onChange={(e) => setVal(key, e.target.value)}>
                <option value="">Select</option>
                {db.departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </label>
          );
        }
        if (Array.isArray(type)) {
          return (
            <label key={key}>
              {label}
              <select value={values[key]} onChange={(e) => setVal(key, e.target.value)}>
                {type.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
          );
        }
        if (type === 'area' || type === 'list') {
          return (
            <label className="full" key={key}>
              {label}
              <textarea rows={3} value={values[key]} onChange={(e) => setVal(key, e.target.value)} />
            </label>
          );
        }
        return (
          <label key={key}>
            {label}
            <input type={type} value={values[key]} onChange={(e) => setVal(key, e.target.value)} />
          </label>
        );
      })}
      {err && <p className="err full" role="alert">{err}</p>}
      <button type="submit" className="btn">Save</button>
      <button type="button" className="btn out" onClick={onClose}>Cancel</button>
    </form>
  );
}

export default function AdminPage() {
  const { db, updateDb, staff, setStaff, deptName, docName, toast, setDialogContent, closeDialog, resetDemo } = useHospital();
  const [role, setRole] = useState('super');
  const [password, setPassword] = useState('');
  const [loginErr, setLoginErr] = useState('');
  const [tab, setTab] = useState('dashboard');
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [siteDraft, setSiteDraft] = useState(() => ({ ...db.site }));

  const allowed = (k) => Boolean(staff && ROLES[staff]?.tabs.includes(k));
  const activeTab = allowed(tab) ? tab : ROLES[staff]?.tabs[0] || 'dashboard';

  const statusCounts = useMemo(() => {
    const map = {};
    db.appointments.forEach((a) => { map[a.status] = (map[a.status] || 0) + 1; });
    return map;
  }, [db.appointments]);

  if (!staff) {
    const login = (e) => {
      e.preventDefault();
      if (password !== 'demo123') return setLoginErr('The demo password is not correct.');
      setStaff(role);
      setTab(ROLES[role].tabs[0]);
      setQ('');
      setStatusFilter('');
      setPage(1);
      setLoginErr('');
      updateDb((prev) => prev, 'Signed in', ROLES[role].label);
    };

    return (
      <>
        <PageIntro title="Staff Login" lead="Demo dashboard. Do not enter real hospital data." />
        <Section>
          <div className="two top">
            <form className="panel form" onSubmit={login} noValidate>
              <label className="full">
                Role
                <select value={role} onChange={(e) => setRole(e.target.value)}>
                  {Object.entries(ROLES).map(([k, r]) => <option key={k} value={k}>{r.label}</option>)}
                </select>
              </label>
              <label className="full">
                Password
                <input type="password" value={password} onChange={(e) => { setPassword(e.target.value); setLoginErr(''); }} />
              </label>
              {loginErr && <p className="err full" role="alert">{loginErr}</p>}
              <button type="submit" className="btn full">Log in</button>
            </form>
            <div className="info">
              <b>Demo password:</b> demo123
              <p className="mt">Each role sees different sections. This shows how permissions work but does not secure data.</p>
            </div>
          </div>
        </Section>
      </>
    );
  }

  const switchTab = (nextTab) => {
    setTab(nextTab);
    setQ('');
    setStatusFilter('');
    setPage(1);
    if (nextTab === 'settings') setSiteDraft({ ...db.site });
  };

  const openEditor = (item = null) => {
    if (!allowed(activeTab)) return;
    setDialogContent(<RecordEditor kind={activeTab} item={item} onClose={closeDialog} />);
  };

  const setStatus = (item, to) => {
    if (!allowed(activeTab) || staff === 'doctor') return;
    updateDb((prev) => ({
      ...prev,
      [activeTab]: prev[activeTab].map((x) => (x.id === item.id ? { ...x, status: to } : x)),
    }), `${item.ref || item.type}: ${to}`);
    toast(`Marked ${to.toLowerCase()}`);
  };

  const removeRecord = (item) => {
    if (!allowed(activeTab)) return;
    if (activeTab === 'departments' && db.doctors.some((d) => d.dept === item.id)) {
      return toast('Move or delete this department’s doctors first');
    }
    if (activeTab === 'doctors' && db.appointments.some((a) => a.doctor === item.id && isLiveAppt(a))) {
      return toast('This doctor has active appointments');
    }
    if (!window.confirm(`Delete ${item.name}?`)) return;
    updateDb((prev) => ({
      ...prev,
      [activeTab]: prev[activeTab].filter((x) => x.id !== item.id),
    }), `Deleted ${item.name} from ${activeTab}`);
  };

  const saveSettings = (e) => {
    e.preventDefault();
    if (!allowed('settings')) return;
    const cleaned = {};
    Object.keys(SITE).forEach((k) => { cleaned[k] = String(siteDraft[k] ?? '').trim(); });
    updateDb((prev) => ({ ...prev, site: cleaned }), 'Updated hospital information');
    toast('Saved');
  };

  const renderDashboard = () => {
    const A = db.appointments;
    const colours = {
      Pending: '#e0a326',
      Confirmed: '#12906a',
      Completed: '#1769aa',
      'Cancellation requested': '#e58b7e',
      Cancelled: '#b42318',
    };
    let at = 0;
    const ring = Object.entries(colours).map(([s, c]) => {
      const from = at;
      at += ((statusCounts[s] || 0) / (A.length || 1)) * 360;
      return `${c} ${from}deg ${at}deg`;
    }).join(',');
    const week = Array.from({ length: 7 }, (_, i) => {
      const d = addDays(i);
      return [dayOf(d), A.filter((a) => a.date === d && isLiveAppt(a)).length];
    });
    const topWeek = Math.max(1, ...week.map((x) => x[1]));
    const depts = db.departments
      .map((d) => [d.name, A.filter((a) => a.dept === d.id).length])
      .filter((x) => x[1])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    const most = Math.max(1, ...depts.map((x) => x[1]));
    const waiting = A.filter((a) => ['Pending', 'Cancellation requested'].includes(a.status)).slice(0, 5);

    return (
      <>
        <div className="stats">
          <div><b>{A.length}</b>Total requests</div>
          <div><b>{statusCounts.Pending || 0}</b>Pending</div>
          <div><b>{statusCounts.Confirmed || 0}</b>Confirmed</div>
          <div><b>{statusCounts.Cancelled || 0}</b>Cancelled</div>
          <div><b>{statusCounts['Cancellation requested'] || 0}</b>Cancellation requests</div>
          <div><b>{db.messages.filter((m) => m.status === 'New').length}</b>New messages</div>
          <div><b>{db.doctors.length}</b>Doctors</div>
          <div><b>{db.departments.length}</b>Departments</div>
        </div>

        <div className="x-dash">
          <div className="panel">
            <h2 style={{ fontSize: '1.2rem' }}>Requests by status</h2>
            <div className="x-donut">
              <div className="x-ring" style={{ background: A.length ? `conic-gradient(${ring})` : '#e0e9f0' }}>
                <span><b>{A.length}</b>requests</span>
              </div>
              <ul className="x-key">
                {Object.entries(colours).map(([s, c]) => (
                  <li key={s}><i style={{ background: c }} />{s}: <b>{statusCounts[s] || 0}</b></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="panel">
            <h2 style={{ fontSize: '1.2rem' }}>Active appointments, next 7 days</h2>
            <div className="x-cols">
              {week.map(([day, count], i) => (
                <div key={i}>
                  <b>{count}</b>
                  <span style={{ height: `${(count / topWeek) * 70}%` }} />
                  {day}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="x-dash">
          <div className="panel">
            <h2 style={{ fontSize: '1.2rem' }}>Waiting for review</h2>
            {waiting.length ? waiting.map((a) => (
              <p key={a.id} className="small" style={{ padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                <b>{a.name}</b><br />{docName(a.doctor)}, {niceDate(a.date)}<br />{a.status}
              </p>
            )) : <p className="mt">Nothing is waiting.</p>}
            <button type="button" className="btn sm mt" onClick={() => switchTab('appointments')}>Open appointments</button>
          </div>
          <div className="panel">
            <h2 style={{ fontSize: '1.2rem' }}>Requests by department</h2>
            {depts.length ? depts.map(([name, count]) => (
              <div className="bar" key={name}>
                {name}<span style={{ width: `${(count / most) * 100}%` }} /><b>{count}</b>
              </div>
            )) : <p className="mt">No requests yet.</p>}
          </div>
        </div>

        {staff === 'super' && (
          <button
            type="button"
            className="btn out"
            onClick={() => { if (window.confirm('Reset all demo data?')) resetDemo(); }}
          >
            Reset all demo data
          </button>
        )}
      </>
    );
  };

  const renderTable = () => {
    const k = activeTab;
    const statuses = {
      appointments: ['Pending', 'Confirmed', 'Cancellation requested', 'Cancelled', 'Completed'],
      messages: ['New', 'In progress', 'Closed'],
    }[k];

    let rows = db[k] || [];
    if (k === 'appointments') {
      rows = rows.map((x) => ({ ...x, d: docName(x.doctor), p: deptName(x.dept) }));
      if (ROLES[staff]?.doctor) rows = rows.filter((x) => x.doctor === ROLES[staff].doctor);
    }
    rows = rows.filter(
      (x) => JSON.stringify(x).toLowerCase().includes(q.toLowerCase()) && (!statusFilter || x.status === statusFilter)
    );
    const size = 8;
    const pages = Math.max(1, Math.ceil(rows.length / size));
    const curPage = Math.min(page, pages);
    const visible = rows.slice((curPage - 1) * size, curPage * size);

    const heads =
      k === 'appointments' ? ['Reference', 'Patient', 'Doctor', 'Date', 'Status', staff === 'doctor' ? '' : 'Actions'] :
      k === 'messages' ? ['Received', 'Type', 'From', 'Message', 'Status', 'Actions'] :
      k === 'logs' ? ['Time', 'User', 'Activity'] : ['Name', 'Details', 'Actions'];

    return (
      <>
        <div className="row mt">
          <label style={{ flex: 1, minWidth: 200 }}>
            Search
            <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
          </label>
          {statuses && (
            <label>
              Status
              <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
                <option value="">All</option>
                {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
          )}
        </div>

        <div className="scroll">
          <table>
            <thead>
              <tr>{heads.map((h, i) => <th key={i}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {visible.length ? visible.map((x) => {
                if (k === 'appointments') {
                  return (
                    <tr key={x.id}>
                      <td data-label="Reference">{x.ref}</td>
                      <td data-label="Patient">
                        {x.name}
                        {staff !== 'doctor' && <><br /><small>{x.phone}</small></>}
                        {x.note && <><br /><small>{x.note}</small></>}
                      </td>
                      <td data-label="Doctor">{x.d}<br /><small>{x.p}</small></td>
                      <td data-label="Date">{niceDate(x.date)}<br />{t12(x.slot)} · {x.type}</td>
                      <td data-label="Status"><span className={`tag ${statusTone(x.status)}`}>{x.status}</span></td>
                      <td data-label="Actions">
                        {staff !== 'doctor' && isLiveAppt(x) && (
                          <div className="row">
                            <button
                              type="button"
                              className="btn sm out"
                              onClick={() => setStatus(x, x.status === 'Confirmed' ? 'Completed' : 'Confirmed')}
                            >
                              {x.status === 'Confirmed' ? 'Complete' : 'Confirm'}
                            </button>
                            <button type="button" className="btn sm out" onClick={() => setStatus(x, 'Cancelled')}>
                              Cancel
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                }
                if (k === 'messages') {
                  return (
                    <tr key={x.id}>
                      <td data-label="Received">{x.time}</td>
                      <td data-label="Type">{x.type}<br /><small>{x.topic}</small></td>
                      <td data-label="From">{x.name}<br /><small>{x.phone}</small></td>
                      <td data-label="Message">{x.text}</td>
                      <td data-label="Status"><span className={`tag ${statusTone(x.status)}`}>{x.status}</span></td>
                      <td data-label="Actions">
                        <div className="row">
                          <button type="button" className="btn sm out" onClick={() => setStatus(x, 'In progress')}>Start</button>
                          <button type="button" className="btn sm out" onClick={() => setStatus(x, 'Closed')}>Close</button>
                        </div>
                      </td>
                    </tr>
                  );
                }
                if (k === 'logs') {
                  return (
                    <tr key={x.id}>
                      <td data-label="Time">{x.time}</td>
                      <td data-label="User">{x.user}</td>
                      <td data-label="Activity">{x.text}</td>
                    </tr>
                  );
                }
                return (
                  <tr key={x.id}>
                    <td data-label="Name"><b>{x.name}</b></td>
                    <td data-label="Details">
                      {k === 'doctors' ? (
                        <>{deptName(x.dept)}<br /><small>{x.days.join(', ')}, {t12(x.start)} – {t12(x.end)} · {x.status}</small></>
                      ) : (
                        <>
                          {x.intro || x.text || x.tests?.join(', ')}{' '}
                          {x.visible === 'No' && <span className="tag r">Hidden</span>}
                        </>
                      )}
                    </td>
                    <td data-label="Actions">
                      <div className="row">
                        <button type="button" className="btn sm out" onClick={() => openEditor(x)}>Edit</button>
                        <button type="button" className="btn sm red" onClick={() => removeRecord(x)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              }) : <tr><td colSpan={heads.length}>No records found.</td></tr>}
            </tbody>
          </table>
        </div>

        <div className="row mt">
          <button type="button" className="btn sm out" onClick={() => setPage((p) => Math.max(1, p - 1))}>Previous</button>
          <span className="small">Page {curPage} of {pages}</span>
          <button type="button" className="btn sm out" onClick={() => setPage((p) => Math.min(pages, p + 1))}>Next</button>
        </div>
      </>
    );
  };

  return (
    <div className="app">
      <nav className="side" aria-label="Admin">
        <div className="x-brand">
          {db.site.name}
          <small>{ROLES[staff]?.label}</small>
        </div>
        {ROLES[staff].tabs.map((k) => (
          <button
            key={k}
            type="button"
            className={activeTab === k ? 'on' : ''}
            onClick={() => switchTab(k)}
          >
            <Icon name={TABS[k][1]} />{TABS[k][0]}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            updateDb((prev) => prev, 'Signed out');
            setStaff(null);
          }}
        >
          <Icon name="logout" />Log out
        </button>
      </nav>

      <div className="work">
        <p className="x-note">
          Demo access only. These roles show the interface and do not secure data. A live system needs server-side login.
        </p>
        <div className="row between">
          <div>
            <h1 style={{ fontSize: '1.6rem' }}>{TABS[activeTab][0]}</h1>
            <p className="small">{ROLES[staff].label}</p>
          </div>
          {SCHEMA[activeTab] && (
            <button type="button" className="btn" onClick={() => openEditor(null)}>Add new</button>
          )}
        </div>

        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'settings' && (
          <form className="panel form mt" onSubmit={saveSettings} noValidate>
            {Object.keys(SITE).map((k) => (
              <label key={k}>
                {k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())}
                <input value={siteDraft[k] ?? ''} onChange={(e) => setSiteDraft((s) => ({ ...s, [k]: e.target.value }))} />
              </label>
            ))}
            <button type="submit" className="btn full">Save information</button>
          </form>
        )}
        {activeTab !== 'dashboard' && activeTab !== 'settings' && renderTable()}
      </div>
    </div>
  );
}
