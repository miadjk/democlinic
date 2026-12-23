export const CLINIC = {
  name: 'Mati City Medical Clinic',
  shortName: 'Mati City Clinic',
  address: '123 Sample Street, Mati City, Davao Oriental (demo address)',
  phone: '(000) 000 0000 (demo)',
  phoneHref: 'tel:0000000000',
  email: 'hello@maticityclinic.demo',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export const DOCTORS = [
  {
    name: 'Dr. Maria Santos',
    specialty: 'Neurologist',
    days: 'Mon–Fri',
    workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    hours: '9:00 AM–4:00 PM',
    image: '/images/dr-maria-santos.jpg',
    alt: 'Dr. Maria Santos, a doctor with long dark hair, wearing a white coat and a red stethoscope',
  },
  {
    name: 'Dr. Daniel Reyes',
    specialty: 'Cardiologist',
    days: 'Mon, Wed, Fri',
    workDays: ['Mon', 'Wed', 'Fri'],
    hours: '1:00–5:00 PM',
    image: '/images/dr-daniel-reyes.jpg',
    alt: 'Dr. Daniel Reyes, a bearded doctor with glasses, standing with arms crossed in a white coat',
  },
  {
    name: 'Dr. Marco Villanueva',
    specialty: 'General Medicine',
    days: 'Tue–Sat',
    workDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    hours: '8:00 AM–3:00 PM',
    image: '/images/dr-marco-villanueva.jpg',
    alt: 'Dr. Marco Villanueva, a smiling doctor with short dark hair, arms crossed in a white coat',
  },
];

export const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const HOURS = [
  { day: 'Monday–Friday', time: '8:00 AM–5:00 PM' },
  { day: 'Saturday', time: '8:00 AM–12:00 NN' },
  { day: 'Sunday & Holidays', time: 'Closed' },
];

export const SERVICES = ['Neurology', 'Cardiology', 'Pulmonology', 'General Medicine'];

export const HMOS = ['Maxicare', 'Intellicare', 'Medicard', 'PhilHealth', 'Cocolife'];

/** Files in /public need the GitHub Pages basePath added by hand. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
