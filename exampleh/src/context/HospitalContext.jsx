import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  HI, ROLES, addDays, dayOf, isLiveAppt, seedDatabase, stamp, todayStr, uid,
} from '../data/hospitalData';

const readStorage = (box, key, fallback) => {
  try {
    const raw = box.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = (box, key, value) => {
  try {
    box.setItem(key, JSON.stringify(value));
  } catch {}
};

const HospitalContext = createContext(null);

export function HospitalProvider({ children }) {
  const [db, setDb] = useState(() => readStorage(localStorage, 'citycare', null) || seedDatabase());
  const [lang, setLang] = useState(() => readStorage(localStorage, 'citycare-lang', 'en'));
  const [staff, setStaff] = useState(() => readStorage(sessionStorage, 'citycare-staff', null));
  const [patient, setPatient] = useState(() => readStorage(sessionStorage, 'citycare-patient', null));
  const [toastMsg, setToastMsg] = useState('');
  const [dialogContent, setDialogContent] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => { writeStorage(localStorage, 'citycare', db); }, [db]);
  useEffect(() => {
    writeStorage(localStorage, 'citycare-lang', lang);
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en-IN';
  }, [lang]);
  useEffect(() => { writeStorage(sessionStorage, 'citycare-staff', staff); }, [staff]);
  useEffect(() => { writeStorage(sessionStorage, 'citycare-patient', patient); }, [patient]);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 2600);
  }, []);

  const t = useCallback((s) => (lang === 'hi' && HI[s]) || s, [lang]);

  const toggleLang = useCallback(() => setLang((prev) => (prev === 'hi' ? 'en' : 'hi')), []);

  const updateDb = useCallback((updater, logText, actorOverride) => {
    setDb((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (!logText) return next;
      const actor = actorOverride ?? (staff ? ROLES[staff]?.label : 'Website');
      return {
        ...next,
        logs: [{ id: uid(), time: stamp(), user: actor, text: logText }, ...(next.logs || [])].slice(0, 200),
      };
    });
  }, [staff]);

  const byId = useCallback((key, id) => (db[key] || []).find((x) => x.id === id), [db]);
  const deptName = useCallback((id) => byId('departments', id)?.name || 'Department removed', [byId]);
  const docName = useCallback((id) => byId('doctors', id)?.name || 'Doctor removed', [byId]);
  const isToday = useCallback((d) => d.status === 'Available' && d.days.includes(dayOf(todayStr())), []);

  const slotTaken = useCallback(
    (docId, date, slot) => db.appointments.some((a) => a.doctor === docId && a.date === date && a.slot === slot && isLiveAppt(a)),
    [db.appointments]
  );

  const slotsFor = useCallback((doc, date) => {
    if (!doc || !date || !doc.days.includes(dayOf(date))) return [];
    const toMins = (x) => { const [h, m] = x.split(':').map(Number); return h * 60 + m; };
    const now = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).format(new Date());
    const out = [];
    for (let m = toMins(doc.start); m < toMins(doc.end); m += 30) {
      const s = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
      if (date !== todayStr() || s > now) out.push(s);
    }
    return out;
  }, []);

  const openDates = useCallback((doc, max = 6) => {
    const out = [];
    if (!doc || doc.status !== 'Available') return out;
    for (let n = 0; n <= 60 && out.length < max; n++) {
      const x = addDays(n);
      if (slotsFor(doc, x).some((s) => !slotTaken(doc.id, x, s))) out.push(x);
    }
    return out;
  }, [slotsFor, slotTaken]);

  const waLink = useCallback(
    (text) => `https://wa.me/${db.site.whatsapp}?text=${encodeURIComponent(text)}`,
    [db.site.whatsapp]
  );

  const directionsLink = useCallback(
    () => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(db.site.map)}`,
    [db.site.map]
  );

  const resetDemo = useCallback(() => {
    setDb({
      ...seedDatabase(),
      logs: [{ id: uid(), time: stamp(), user: ROLES[staff]?.label || 'Super Admin', text: 'Reset demo data' }],
    });
    toast('Demo data reset');
  }, [staff, toast]);

  const closeDialog = useCallback(() => setDialogContent(null), []);

  return (
    <HospitalContext.Provider
      value={{
        db, updateDb, lang, toggleLang, t,
        staff, setStaff, patient, setPatient,
        toastMsg, toast,
        dialogContent, setDialogContent, closeDialog,
        byId, deptName, docName, isToday, slotTaken, slotsFor, openDates,
        waLink, directionsLink, resetDemo,
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
}

export const useHospital = () => useContext(HospitalContext);
