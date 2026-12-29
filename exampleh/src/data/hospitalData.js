export const SITE = {
  name: 'CityCare',
  type: 'Multispeciality Hospital',
  phone: '+91 00000 00000',
  emergency: '+91 00000 00001',
  ambulance: 'To be added',
  lab: '+91 00000 00002',
  tpa: 'To be added',
  whatsapp: '910000000000',
  email: 'hello@example.com',
  address: 'Plot No. 00, Hospital Road, Your City, State 000000',
  map: 'New Delhi, India',
  hours: 'OPD: Monday – Saturday, 9:00 AM – 6:00 PM',
  visiting: 'To be confirmed by the hospital',
  emergencyHours: 'Emergency hours to be confirmed',
  grievance: 'Grievance officer details to be added',
  accreditation: 'No accreditation is listed. Add only verified certificates.',
  heroImage: 'images/hospital/hero.jpg',
  facebook: 'https://www.facebook.com/',
  instagram: 'https://www.instagram.com/',
  google: 'https://www.google.com/maps',
};

export const DEPTS_RAW = `Cardiology|Medical|heartbeat|Care for heart and blood vessel conditions.|Heart consultation, ECG review, Blood pressure care, Follow-up care
Neurology|Medical|brain|Care for conditions of the brain, spine and nerves.|Headache clinic, Stroke follow-up, Epilepsy care, Nerve assessment
Orthopaedics|Surgical|bone|Care for bones, joints, muscles and injuries.|Joint pain, Fracture care, Sports injuries, Spine consultation
General Medicine|Medical|stethoscope|First consultation and ongoing care for adults.|Fever and infections, Diabetes care, Blood pressure, Preventive advice
General Surgery|Surgical|scissors|Assessment and planned surgery for common conditions.|Hernia, Gallbladder, Wound care, Surgical opinion
Gynaecology & Obstetrics|Women & Child|gender-female|Care for women through every stage of life.|Pregnancy care, Menstrual health, Menopause care, Routine screening
Paediatrics|Women & Child|baby-carriage|Friendly care for babies, children and teenagers.|Child consultation, Vaccination advice, Growth checks, Newborn care
Dermatology|Medical|hand-finger|Care for skin, hair and nail concerns.|Acne, Eczema, Hair concerns, Skin infections
ENT|Surgical|ear|Care for ear, nose and throat conditions.|Hearing concerns, Sinus problems, Throat care, Allergy review
Ophthalmology|Surgical|eye|Eye examinations and treatment planning.|Vision check, Cataract opinion, Eye infections, Diabetic eye review
Urology|Surgical|droplet-half|Care for the urinary system and male reproductive health.|Kidney stones, Prostate care, Urinary infections, Surgical opinion
Gastroenterology|Medical|apple|Care for the stomach, liver and digestive system.|Acidity, Liver care, Bowel concerns, Endoscopy opinion
Nephrology|Medical|droplets|Care for kidney conditions.|Kidney function review, Dialysis guidance, Kidney follow-up, Blood pressure review
Oncology|Medical|ribbon-health|Coordinated cancer consultation and support.|Cancer consultation, Second opinion, Treatment planning, Follow-up care
Pulmonology|Medical|lungs|Care for lungs and breathing concerns.|Asthma, Persistent cough, Lung function review, Sleep concerns
Emergency & Critical Care|Emergency|ambulance|Urgent assessment and care for critically ill patients.|Emergency assessment, Trauma care, Critical care, Stabilisation
Physiotherapy|Support|stretching|Movement, strength and recovery support.|Post-surgery recovery, Back and neck pain, Stroke rehabilitation, Exercise planning
Radiology|Support|radioactive|Imaging that helps doctors plan care.|Digital X-Ray, Ultrasound, CT Scan, MRI`;

export const DOCS_RAW = 'Aarav Mehta,Nisha Kapoor,Rohan Verma,Kavita Rao,Sameer Joshi,Ananya Sharma,Vivek Nair,Pooja Sethi,Arjun Malhotra,Meera Iyer,Karan Gupta,Ritu Bansal,Manish Kulkarni,Sneha Reddy,Imran Khan,Divya Pillai,Rahul Das,Neha Mishra';

export const FACS_RAW = `Emergency Department|ambulance|vehicle|Urgent assessment for patients who need immediate care.
ICU|heart-rate-monitor|ward|Close monitoring for critically ill patients.
NICU|baby-carriage|ward|Specialised care for newborns who need extra support.
Operation Theatre|scissors|theatre|A controlled environment for planned and urgent surgery.
Ambulance Services|ambulance|vehicle|Patient transport arranged through the emergency desk.
Inpatient Rooms|bed|ward|Comfortable rooms for patients who stay overnight.
General Wards|bed|ward|Shared accommodation with nursing support.
Private Rooms|door|ward|Individual rooms with space for an attendant.
Pharmacy|pill|shelf|Medicines supplied against a valid prescription.
Pathology Laboratory|microscope|lab|Sample testing requested by your doctor.
Blood Bank|droplet|lab|Blood storage and donation support.
CT Scan|scan|scan|Detailed cross-sectional imaging.
MRI|scan|scan|Imaging of soft tissues, joints and organs.
Digital X-Ray|radioactive|scan|Quick digital imaging of bones and chest.
Ultrasound|wave-sine|scan|Imaging that uses sound waves.
ECG|heartbeat|ward|A recording of the heart’s electrical activity.
Physiotherapy|stretching|lobby|Space and equipment for guided recovery.
Cafeteria|coffee|lobby|Meals and refreshments for visitors.
Parking|parking|vehicle|Parking for patients and visitors.
Wheelchair Assistance|wheelchair|lobby|Help moving around the hospital. Ask at reception.
Lift and Accessibility|elevator|lobby|Step-free movement between floors.`;

export const DIAG_RAW = `Blood Tests|droplet|Routine and specialised blood tests.
Pathology|microscope|Laboratory study of samples.
Radiology|radioactive|X-Ray and other imaging services.
CT Scan|scan|Cross-sectional imaging, by appointment.
MRI|scan|Tell staff about any implants before your scan.
Ultrasound|wave-sine|Some scans need special preparation.
ECG|heartbeat|A short, painless heart tracing.
Health Checkup Packages|clipboard-heart|Grouped screening tests for different needs.`;

export const PACKS_RAW = `Basic Health Checkup|Complete blood count, Blood sugar, Urine test, Doctor consultation
Full Body Checkup|Complete blood count, Liver profile, Kidney profile, Lipid profile, Chest X-Ray, ECG
Senior Citizen Package|Blood sugar, Kidney profile, ECG, Vision check, Doctor consultation
Women's Health Package|Complete blood count, Thyroid profile, Ultrasound, Gynaecology consultation
Cardiac Health Package|Lipid profile, ECG, Blood sugar, Cardiology consultation
Diabetes Screening|Fasting blood sugar, HbA1c, Kidney profile, Diet advice`;

export const NEWS_RAW = [
  ['Announcement', 'Demo announcement: new appointment desk timings', 'Hospital staff can edit or remove this sample notice from the admin dashboard.'],
  ['Health article', 'Preparing for your first OPD visit', 'Bring your previous prescriptions, recent reports and a list of the medicines you take. Write down your questions beforehand so that you remember to ask them.'],
  ['Health article', 'Everyday habits that support your heart', 'Regular activity, balanced meals, good sleep and avoiding tobacco all support heart health. Speak to a doctor before starting a new exercise plan if you have a medical condition.'],
  ['Event', 'Sample medical camp', 'Use this entry for a real camp. Add the date, venue and registration details once they are confirmed.'],
];

export const HELP = {
  new: ['New Patient Guide', 'user-plus', {
    'Registration process': ['Visit the reception or registration desk.', 'Share your basic details and photo identification.', 'Collect your patient registration number.'],
    'Documents required': ['Government photo identification', 'Previous prescriptions and reports', 'Insurance card, if you have one'],
    'OPD process': ['Check in at reception before your time.', 'Wait for your name or token to be called.', 'Meet the doctor and collect your prescription.'],
    'Appointment preparation': ['Carry a list of your current medicines.', 'Mention any allergies to the doctor.', 'Ask in advance whether your test needs fasting.'],
  }],
  admission: ['Admission Information', 'bed', {
    'Admission procedure': ['Your doctor advises admission.', 'The admission desk explains rooms, estimates and forms.', 'The nursing team receives you on the ward.'],
    'Required documents': ['Doctor’s admission advice', 'Photo identification of patient and attendant', 'Insurance or TPA documents'],
    'Room categories': ['General ward', 'Shared room', 'Private room', 'Categories and charges are confirmed by the hospital.'],
    'Attendant guidelines': ['Carry your attendant pass.', 'Follow the ward team’s instructions.'],
  }],
  discharge: ['Discharge Information', 'door-exit', {
    'Discharge process': ['The doctor confirms that you are fit for discharge.', 'Staff prepare your summary and medicines.', 'The team explains care at home.'],
    'Billing process': ['The billing desk shares the final bill.', 'Insurance approval may add waiting time.'],
    'Follow-up instructions': ['Note the date on your discharge summary.', 'Contact the hospital sooner if symptoms worsen.'],
  }],
  insurance: ['Insurance & TPA', 'shield-check', {
    'Insurance partners': ['The hospital will publish its verified list here.'],
    'Cashless treatment': ['Cashless treatment depends on your policy and the insurer’s approval.'],
    'Required documents': ['Insurance or TPA card', 'Photo identification', 'Doctor’s advice and reports'],
    'Pre-authorisation': ['Contact the TPA desk before a planned admission.', 'For an emergency admission, inform the desk as early as possible.'],
  }],
  rights: ['Rights & Responsibilities', 'scale', {
    'Your rights': ['Privacy and dignity', 'Clear information about your care', 'Informed consent before procedures', 'Access to your medical records', 'A fair complaint process'],
    'Your responsibilities': ['Share accurate health information.', 'Respect staff, patients and property.', 'Follow hospital safety rules.'],
    'Complaints and grievances': ['Use the Feedback page or contact the grievance officer.'],
  }],
  visitors: ['Visitor Information', 'users', {
    'Visitor rules': ['Keep noise low and phones on silent.', 'Clean your hands before and after a visit.', 'Do not visit if you are unwell.'],
    'Attendant policies': ['The ward team confirms how many attendants may stay.'],
    'Hospital restrictions': ['No smoking, alcohol or weapons.', 'Do not take photographs of patients.'],
  }],
  billing: ['Billing & Payments', 'receipt', {
    'Billing information': ['Ask the billing desk for an itemised bill.'],
    'Payment methods': ['Accepted methods will be confirmed by the hospital.'],
    'Estimate enquiry': ['Send an enquiry from the Contact page. An estimate may change with your treatment.'],
    'Refund and cancellation': ['The hospital will add its approved policy here.'],
  }],
};

export const FAQ = [
  ['Is my appointment confirmed when I submit the form?', 'No. It is a request. The hospital checks the doctor’s schedule and then confirms it.'],
  ['Can I use the website in an emergency?', 'No. Call 112 or go to the nearest emergency department.'],
  ['How do I cancel an appointment?', 'Use “Cancel a request” on the booking page with your reference number and mobile number.'],
  ['Can I get reports online?', 'Reports are available only inside the patient portal, never through a public link.'],
  ['Do I need to fast before a test?', 'It depends on the test. Confirm with the laboratory before your visit.'],
];

export const LEGAL = {
  privacy: ['Privacy Policy', [
    'This demo stores entries only in your browser. It does not send them to a hospital.',
    'A live website should explain what is collected, why, how long it is kept and how to ask for correction or deletion.',
    'Please do not enter detailed medical history in public forms. The map and fonts load from Google.',
  ]],
  terms: ['Terms and Conditions', [
    'An online appointment is a request until the hospital confirms it.',
    'Timings, services and charges may change and should be confirmed with the hospital.',
  ]],
  disclaimer: ['Medical Disclaimer', [
    'Website content is general information and not medical advice, diagnosis or treatment.',
    'In an emergency, call 112 or visit the nearest emergency department.',
  ]],
};

export const HI = {
  'Home': 'होम',
  'About Hospital': 'अस्पताल परिचय',
  'Departments': 'विभाग',
  'Doctors': 'डॉक्टर',
  'Facilities': 'सुविधाएँ',
  'Contact Us': 'संपर्क करें',
  'Book Appointment': 'अपॉइंटमेंट लें',
  'Emergency Call': 'आपातकालीन कॉल',
  'Compassionate Care. Advanced Healthcare. Better Lives.': 'संवेदनशील देखभाल। उन्नत स्वास्थ्य सेवा। बेहतर जीवन।',
  'Your trusted healthcare partner, delivering patient-focused medical care with experienced professionals and modern facilities.': 'आपका भरोसेमंद स्वास्थ्य साथी, अनुभवी विशेषज्ञों और आधुनिक सुविधाओं के साथ रोगी-केंद्रित देखभाल।',
  'Book an Appointment': 'अपॉइंटमेंट लें',
  'Explore Our Doctors': 'हमारे डॉक्टर देखें',
  'How can we help you today?': 'आज हम आपकी क्या सहायता कर सकते हैं?',
  'Find a Doctor': 'डॉक्टर खोजें',
  'Explore Departments': 'विभाग देखें',
  'Diagnostic Services': 'जाँच सेवाएँ',
  'Patient Information': 'रोगी जानकारी',
  'Contact & Directions': 'संपर्क और दिशा',
  'Our departments': 'हमारे विभाग',
  'Meet our doctors': 'हमारे डॉक्टरों से मिलें',
  'Health Packages': 'स्वास्थ्य पैकेज',
  'News & Events': 'समाचार और कार्यक्रम',
  'Medical emergency?': 'चिकित्सा आपातकाल?',
  'Request an appointment': 'अपॉइंटमेंट का अनुरोध करें',
  'For medical emergencies, contact emergency services or visit the nearest emergency department immediately. Do not wait for a website response.': 'चिकित्सा आपातकाल में तुरंत आपातकालीन सेवा से संपर्क करें या नज़दीकी आपातकालीन विभाग जाएँ। वेबसाइट के उत्तर की प्रतीक्षा न करें।',
  'Online appointment requests are not intended for medical emergencies.': 'ऑनलाइन अपॉइंटमेंट अनुरोध चिकित्सा आपातकाल के लिए नहीं हैं।',
  'Patient Portal': 'रोगी पोर्टल',
  'Find care by speciality': 'विशेषज्ञता के अनुसार देखभाल खोजें',
  'Continue': 'आगे बढ़ें',
  'View all': 'सभी देखें',
  'Spaces designed around your care': 'आपकी देखभाल के लिए बनी सुविधाएँ',
  'Clear answers start with good diagnostics': 'सही जाँच से स्पष्ट उत्तर',
  'Planning your visit?': 'अस्पताल आने की योजना है?',
  'Easy appointment requests': 'आसान अपॉइंटमेंट अनुरोध',
  'Clear patient guidance': 'स्पष्ट रोगी मार्गदर्शन',
  'Help in Hindi and English': 'हिन्दी और अंग्रेज़ी में सहायता',
  'View profile': 'प्रोफ़ाइल देखें',
  'Book': 'बुक करें',
};

export const NAV = [
  ['/', 'Home'],
  ['/about', 'About Hospital'],
  ['/departments', 'Departments'],
  ['/doctors', 'Doctors'],
  ['/facilities', 'Facilities'],
  ['/contact', 'Contact Us'],
];

export const TABS = {
  dashboard: ['Dashboard', 'layout-dashboard'],
  appointments: ['Appointments', 'calendar'],
  messages: ['Enquiries & feedback', 'message'],
  doctors: ['Doctors & schedules', 'stethoscope'],
  departments: ['Departments', 'building-hospital'],
  facilities: ['Facilities', 'bed'],
  diagnostics: ['Diagnostics', 'microscope'],
  packages: ['Health packages', 'clipboard-heart'],
  news: ['News & events', 'news'],
  settings: ['Hospital information', 'settings'],
  logs: ['Activity log', 'history'],
};

export const ROLES = {
  super: { label: 'Super Admin', tabs: Object.keys(TABS) },
  admin: { label: 'Hospital Administrator', tabs: Object.keys(TABS).filter((x) => x !== 'logs') },
  reception: { label: 'Receptionist', tabs: ['dashboard', 'appointments', 'messages'] },
  doctor: { label: 'Doctor', tabs: ['appointments'], doctor: 'd1' },
};

export const SCHEMA = {
  doctors: [
    ['name', 'Name', 'text'],
    ['dept', 'Department', 'dept'],
    ['qual', 'Qualification (verified)', 'text'],
    ['exp', 'Experience', 'text'],
    ['langs', 'Languages', 'text'],
    ['days', 'Consultation days', 'days'],
    ['start', 'Start time', 'time'],
    ['end', 'End time', 'time'],
    ['status', 'Status', ['Available', 'On leave']],
    ['image', 'Photo path', 'text'],
    ['bio', 'Biography', 'area'],
  ],
  departments: [
    ['name', 'Name', 'text'],
    ['group', 'Category', ['Medical', 'Surgical', 'Women & Child', 'Emergency', 'Support']],
    ['icon', 'Tabler icon name', 'text'],
    ['image', 'Photo path', 'text'],
    ['intro', 'Introduction', 'area'],
    ['services', 'Services, separated by commas', 'list'],
  ],
  facilities: [
    ['name', 'Name', 'text'],
    ['icon', 'Tabler icon name', 'text'],
    ['scene', 'Illustration', ['ward', 'lab', 'scan', 'theatre', 'lobby', 'shelf', 'vehicle']],
    ['visible', 'Show on website', ['Yes', 'No']],
    ['availability', 'Availability', 'text'],
    ['image', 'Photo path', 'text'],
    ['text', 'Description', 'area'],
  ],
  diagnostics: [
    ['name', 'Name', 'text'],
    ['icon', 'Tabler icon name', 'text'],
    ['text', 'Description', 'area'],
  ],
  packages: [
    ['name', 'Name', 'text'],
    ['price', 'Price, for example ₹1,500', 'text'],
    ['tests', 'Tests, separated by commas', 'list'],
    ['prep', 'Preparation', 'area'],
  ],
  news: [
    ['name', 'Title', 'text'],
    ['type', 'Type', ['Announcement', 'Health article', 'Event']],
    ['date', 'Date', 'date'],
    ['text', 'Text', 'area'],
  ],
};

export const REAL_SCENES = {
  lobby: 'images/hospital/lobby.jpg',
  ward: 'images/hospital/ward.jpg',
  icu: 'images/hospital/icu.jpg',
  lab: 'images/hospital/lab2.jpg',
  scan: 'images/hospital/scan.jpg',
  theatre: 'images/hospital/theatre.jpg',
  shelf: 'images/hospital/shelf.jpg',
  vehicle: 'images/hospital/vehicle.jpg',
};

export const DEPT_SCENE = {
  'General Surgery': 'theatre',
  'Orthopaedics': 'theatre',
  'Urology': 'theatre',
  'Radiology': 'scan',
  'Neurology': 'scan',
  'Oncology': 'scan',
  'Emergency & Critical Care': 'vehicle',
  'Nephrology': 'lab',
  'Gastroenterology': 'lab',
  'Cardiology': 'icu',
  'Pulmonology': 'icu',
  'Paediatrics': 'ward',
  'Gynaecology & Obstetrics': 'ward',
  'General Medicine': 'ward',
};

export const DOC_PHOTOS = {
  m: ['images/hospital/doc_m1.jpg', 'images/hospital/doc_m2.jpg'],
  f: ['images/hospital/doc_f1.jpg', 'images/hospital/doc_f2.jpg'],
};

export const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const splitList = (s) => String(s || '').split(',').map((x) => x.trim()).filter(Boolean);
export const uid = () => Math.random().toString(36).slice(2, 9);
export const todayStr = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
export const addDays = (n) => {
  const d = new Date(todayStr() + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
export const dayOf = (d) => DAYS[new Date(d + 'T00:00:00Z').getUTCDay()];
export const niceDate = (d) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' });
export const t12 = (t) => {
  const [h, m] = t.split(':');
  return `${h % 12 || 12}:${m} ${h >= 12 ? 'PM' : 'AM'}`;
};
export const mobileDigits = (p) => String(p || '').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
export const badPhone = (p) => !/^[6-9]\d{9}$/.test(mobileDigits(p));
export const telHref = (p) => 'tel:' + String(p || '').replace(/[^\d+]/g, '');
export const stamp = () => new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
export const isLiveAppt = (a) => !['Cancelled', 'Completed'].includes(a.status);
export const statusTone = (s) =>
  ({ Confirmed: 'g', Completed: '', Pending: 'y', Cancelled: 'r', 'Cancellation requested': 'r', New: 'y', 'In progress': '', Closed: 'g' }[s] || '');

export function getSceneImage(kind, name = '') {
  const n = name.toLowerCase();
  if (/general ward|icu|nicu/.test(n)) return { src: 'images/hospital/icu.jpg', pos: 'center' };
  if (/blood bank/.test(n)) return { src: 'images/hospital/lab.jpg', pos: 'center 25%' };
  if (kind === 'vehicle') return { src: REAL_SCENES.vehicle, pos: 'center 58%' };
  return { src: REAL_SCENES[kind] || REAL_SCENES.lobby, pos: 'center' };
}

export function getDoctorImage(doc) {
  if (doc.image) return doc.image;
  const n = parseInt(String(doc.id).slice(1), 10) || 0;
  const woman = n % 2 === 0;
  if (woman) return ['d4', 'd8', 'd12', 'd16'].includes(doc.id) ? DOC_PHOTOS.f[1] : DOC_PHOTOS.f[0];
  return ['d3', 'd7', 'd9', 'd13', 'd17'].includes(doc.id) ? DOC_PHOTOS.m[1] : DOC_PHOTOS.m[0];
}

export function seedDatabase() {
  const departments = DEPTS_RAW.split('\n').map((l, i) => {
    const [name, group, icon, intro, s] = l.split('|');
    return { id: 'p' + (i + 1), name, group, icon, intro, services: splitList(s), image: '' };
  });
  const doctors = splitList(DOCS_RAW).map((n, i) => ({
    id: 'd' + (i + 1),
    name: 'Dr. ' + n,
    dept: 'p' + (i + 1),
    qual: 'Qualification to be added',
    exp: 'Experience to be added',
    langs: 'Hindi, English',
    bio: `Fictional profile for the ${departments[i].name} department. Replace it with verified details approved by the doctor.`,
    days: i % 2 ? ['Tue', 'Thu', 'Sat'] : ['Mon', 'Wed', 'Fri'],
    start: i % 3 ? '10:00' : '14:00',
    end: i % 3 ? '13:00' : '17:00',
    status: i === 9 ? 'On leave' : 'Available',
    image: '',
  }));
  const nextFor = (doc) => {
    for (let n = 1; n < 9; n++) if (doc.days.includes(dayOf(addDays(n)))) return addDays(n);
    return addDays(1);
  };
  const appt = (ref, d, date, slot, status) => ({
    id: uid(), ref, name: 'Sample Patient', phone: '9000000001', email: '', doctor: d.id, dept: d.dept, date, slot, type: 'OPD', note: '', status,
  });
  return {
    site: { ...SITE },
    departments,
    doctors,
    facilities: FACS_RAW.split('\n').map((l, i) => {
      const [name, icon, scene, text] = l.split('|');
      return { id: 'f' + i, name, icon, scene, text, availability: 'Availability to be confirmed', visible: 'Yes', image: '' };
    }),
    diagnostics: DIAG_RAW.split('\n').map((l, i) => {
      const [name, icon, text] = l.split('|');
      return { id: 'g' + i, name, icon, text };
    }),
    packages: PACKS_RAW.split('\n').map((l, i) => {
      const [name, s] = l.split('|');
      return { id: 'k' + i, name, tests: splitList(s), price: '', prep: 'Ask the hospital about fasting and medicines before your visit.' };
    }),
    news: NEWS_RAW.map((n, i) => ({ id: 'n' + i, type: n[0], name: n[1], text: n[2], date: todayStr() })),
    appointments: [
      appt('CC-DEMO-1', doctors[0], nextFor(doctors[0]), doctors[0].start, 'Confirmed'),
      appt('CC-DEMO-2', doctors[3], nextFor(doctors[3]), doctors[3].start, 'Pending'),
      appt('CC-DEMO-3', doctors[2], addDays(-20), '10:30', 'Completed'),
    ],
    messages: [],
    logs: [],
  };
}
