export const CLINIC = {
  name: 'Cho Family Clinic',
  address: '123 Sample Street, Mati City, Davao Oriental (demo address)',
  phone: '(000) 000 0000 (demo)',
  email: 'hello@chofamilyclinic.demo',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

type Doctor = {
  name: string;
  specialty: string;
  workDays: string[];
  /** One entry per set of hours, so a shorter Saturday gets its own line. */
  schedule: { days: string; hours: string }[];
  image: string;
  alt: string;
};

export const DOCTORS: Doctor[] = [
  {
    name: 'Dr. Maria Santos',
    specialty: 'Neurologist',
    workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    schedule: [{ days: 'Mon–Fri', hours: '9:00 AM–4:00 PM' }],
    image: '/images/dr-maria-santos.jpg',
    alt: 'Dr. Maria Santos, a doctor with long dark hair, wearing a white coat and a red stethoscope',
  },
  {
    name: 'Dr. Daniel Reyes',
    specialty: 'Cardiologist',
    workDays: ['Mon', 'Wed', 'Fri'],
    schedule: [{ days: 'Mon, Wed, Fri', hours: '1:00–5:00 PM' }],
    image: '/images/dr-daniel-reyes.jpg',
    alt: 'Dr. Daniel Reyes, a bearded doctor with glasses, standing with arms crossed in a white coat',
  },
  {
    name: 'Dr. Grace Mendoza',
    specialty: 'Pulmonologist',
    workDays: ['Tue', 'Thu'],
    schedule: [{ days: 'Tue, Thu', hours: '9:00 AM–3:00 PM' }],
    image: '/images/dr-grace-mendoza.jpg',
    alt: 'Dr. Grace Mendoza, a smiling doctor with clear glasses, wearing a cream suit and a blue stethoscope',
  },
  {
    name: 'Dr. Marco Villanueva',
    specialty: 'General Medicine',
    workDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    schedule: [
      { days: 'Tue–Fri', hours: '8:00 AM–3:00 PM' },
      { days: 'Sat', hours: '8:00 AM–12:00 NN' },
    ],
    image: '/images/dr-marco-villanueva.jpg',
    alt: 'Dr. Marco Villanueva, a smiling doctor with short dark hair, arms crossed in a white coat',
  },
];

export const SERVICES = ['Neurology', 'Cardiology', 'Pulmonology', 'General Medicine'];

/** Days the clinic is open. */
export const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const HOURS = [
  { day: 'Monday–Friday', time: '8:00 AM–5:00 PM' },
  { day: 'Saturday', time: '8:00 AM–12:00 NN' },
  { day: 'Sunday & Holidays', time: 'Closed' },
];

export const HMOS = ['Sample HMO A', 'Sample HMO B', 'Sample HMO C', 'Sample HMO D'];

/** Files in /public need the GitHub Pages basePath added by hand. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
