export interface ClinicService {
  id: string;
  name: string;
  price: string;
  summary: string;
  category: 'consultations' | 'diagnostics' | 'packages';
  included: string;
  iconName: 'stethoscope' | 'heartPulse' | 'flaskConical' | 'scanLine' | 'baby' | 'users';
}

export interface ClinicDoctor {
  id: string;
  name: string;
  role: string;
  specialty: string;
  languages: string[];
  bio: string;
  image: string;
  initials: string;
}

export interface ClinicTestimonial {
  id: string;
  name: string;
  visitType: string;
  rating: number;
  quote: string;
}

export interface ClinicFaq {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  name: 'ROKI Clinics',
  tagline: 'Quality Care, Close to Home',
  addressShort: 'Landmark Plaza, Argwings Kodhek Rd',
  addressFull: 'Landmark Plaza, Ground Floor, Argwings Kodhek Rd, Kilimani, Nairobi (Opposite Nairobi Hospital)',
  phoneDisplay: '+254 700 456 789',
  phoneHref: 'tel:+254700456789',
  whatsappNumber: '254700456789',
  whatsappDisplay: '+254 700 456 789',
  email: 'care@rokiclinics.co.ke',
  hoursShort: 'Mon–Fri 8:00–17:00 · Sat 9:00–13:00',
  hoursLines: [
    { days: 'Monday – Friday', time: '8:00 AM – 5:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 1:00 PM' },
    { days: 'Sunday & Public Holidays', time: 'Closed' },
  ],
  emergencyNumbers: '999 / 112',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Landmark+Plaza+Argwings+Kodhek+Road+Nairobi',
};

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'general-consultation',
    name: 'General Consultation',
    price: 'KES 1,500',
    summary: 'Vitals check, thorough doctor review, and a clear treatment plan for everyday health concerns.',
    category: 'consultations',
    included: 'Blood pressure, temperature, weight/BMI vitals, 20-minute clinician review, prescription & care plan',
    iconName: 'stethoscope',
  },
  {
    id: 'specialist-consultation',
    name: 'Specialist Consultation',
    price: 'KES 3,000',
    summary: 'Focused review for chronic care including diabetes, hypertension, and ongoing monitoring.',
    category: 'consultations',
    included: 'Senior clinician evaluation, medication reconciliation, chronic care monitoring plan, lab review',
    iconName: 'heartPulse',
  },
  {
    id: 'lab-tests',
    name: 'Lab Tests',
    price: 'From KES 500',
    summary: 'On-site blood tests, urinalysis, malaria screening, and routine diagnostic panels.',
    category: 'diagnostics',
    included: 'Sample collection on-site, urinalysis, CBC, malaria rapid/microscopy, HbA1c, lipid & liver panels',
    iconName: 'flaskConical',
  },
  {
    id: 'ultrasound-scan',
    name: 'Ultrasound Scan',
    price: 'KES 3,500',
    summary: 'Obstetric pregnancy scans, abdominal, and pelvic imaging with prompt reporting.',
    category: 'diagnostics',
    included: 'Diagnostic ultrasound imaging, printed/digital images, clinician-reviewed report on the same day',
    iconName: 'scanLine',
  },
  {
    id: 'antenatal-care',
    name: 'Antenatal Care',
    price: 'KES 4,500',
    summary: 'Supportive pregnancy checkups combining clinician review, ultrasound scan, and key labs.',
    category: 'packages',
    included: 'Antenatal physical checkup, obstetric ultrasound, essential pregnancy blood & urine screening',
    iconName: 'baby',
  },
  {
    id: 'family-wellness',
    name: 'Family / Wellness Packages',
    price: 'Custom quote',
    summary: 'Tailored annual health checkups and preventive screening packages for families and teams.',
    category: 'packages',
    included: 'Comprehensive baseline vitals, clinician review, age-appropriate blood panels, and wellness summary',
    iconName: 'users',
  },
];

export const CLINIC_DOCTORS: ClinicDoctor[] = [
  {
    id: 'dr-odhiambo',
    name: 'Dr. Brian Odhiambo',
    role: 'General Physician',
    specialty: 'Primary & Acute Outpatient Care',
    languages: ['English', 'Swahili'],
    bio: 'Focuses on attentive primary care consultations, preventive health checks, and clear follow-up plans for adults and young professionals.',
    image: '/src/assets/images/doctor_general_physician_1795516141423.jpg',
    initials: 'BO',
  },
  {
    id: 'dr-kamau',
    name: 'Dr. Samuel Kamau',
    role: 'Senior Doctor / Specialist',
    specialty: 'Chronic Care (Diabetes & Hypertension)',
    languages: ['English', 'Swahili', 'Kikuyu'],
    bio: 'Over 15 years supporting Nairobi patients with long-term management of blood pressure, blood sugar, and multi-condition outpatient care.',
    image: '/src/assets/images/doctor_senior_specialist_1795516143221.jpg',
    initials: 'SK',
  },
  {
    id: 'dr-muthoni',
    name: 'Dr. Mercy Muthoni',
    role: 'Child Health Physician',
    specialty: 'Families & Children',
    languages: ['English', 'Swahili'],
    bio: 'Creates a calm, unhurried environment for infants, school-age children, and parents seeking growth checks, vaccinations, and paediatric reviews.',
    image: '/src/assets/images/doctor_child_health_1795516142385.jpg',
    initials: 'MM',
  },
  {
    id: 'dr-wanjiru',
    name: 'Dr. Alice Wanjiru',
    role: "Women's Health & Antenatal",
    specialty: "Antenatal Care & Women's Wellness",
    languages: ['English', 'Swahili'],
    bio: 'Supports expectant mothers and women through every trimester with gentle antenatal checkups, ultrasound coordination, and preventive care.',
    image: '/src/assets/images/doctor_womens_health_1795516142285.jpg',
    initials: 'AW',
  },
];

export const CLINIC_TESTIMONIALS: ClinicTestimonial[] = [
  {
    id: 't1',
    name: 'Faith Njeri',
    visitType: 'Antenatal Care Visit · Kilimani',
    rating: 5,
    quote:
      'I walked into Landmark Plaza for my antenatal checkup and felt listened to from reception to the scan room. Everything was explained calmly without rushing.',
  },
  {
    id: 't2',
    name: 'David Kiprop',
    visitType: 'Specialist & Lab Review · Upper Hill',
    rating: 5,
    quote:
      'Booking took less than two minutes and the clinic called to confirm my morning slot. Having the lab right inside the clinic saved me half a day.',
  },
  {
    id: 't3',
    name: 'Grace Achieng',
    visitType: 'Family Consultation · Hurlingham',
    rating: 5,
    quote:
      'Clean, peaceful waiting area and transparent KES pricing before we even started. Paying via M-Pesa was effortless and the staff were wonderful with my son.',
  },
];

export const CLINIC_FAQS: ClinicFaq[] = [
  {
    id: 'faq-insurance',
    question: 'Do you accept insurance?',
    answer:
      'Yes. We accept major Kenyan medical insurance cards alongside Cash and M-Pesa (Paybill / Till). Please carry your physical or digital insurance card and national ID so our reception team can verify your cover before your consultation.',
  },
  {
    id: 'faq-bring',
    question: 'What should I bring?',
    answer:
      'Please bring your National ID or Passport, your medical insurance card (if using insurance), any previous lab reports or ultrasound notes, and a list or photo of medications you currently take.',
  },
  {
    id: 'faq-early',
    question: 'How early should I arrive?',
    answer:
      'We kindly ask patients to arrive 10 minutes before their scheduled time so our nursing team can complete check-in and record your vitals smoothly.',
  },
  {
    id: 'faq-walkins',
    question: 'Do you take walk-ins?',
    answer:
      'Yes, walk-in patients are welcome during our opening hours (Mon–Fri 8:00–17:00, Sat 9:00–13:00). Requesting an appointment online or via WhatsApp helps us reduce your wait time.',
  },
  {
    id: 'faq-labs',
    question: 'When will my lab results be ready?',
    answer:
      'Most routine blood, urine, and malaria tests are ready the same day—often within 30 to 90 minutes. Specialized panels may take 24 hours, and our team will let you know the exact timing before sample collection.',
  },
  {
    id: 'faq-emergency',
    question: "What if it's an emergency?",
    answer:
      'ROKI Clinics is an outpatient clinic and does not operate a 24-hour trauma or emergency room. If you or someone with you is experiencing chest pain, severe breathing difficulty, heavy bleeding, or loss of consciousness, go immediately to the nearest hospital emergency department (such as Nairobi Hospital across the road) or call 999 / 112.',
  },
];

export const INSURANCE_PARTNERS = [
  'SHA / NHIF Accredited',
  'Jubilee Health',
  'AAR Insurance',
  'Britam',
  'CIC Group',
  'M-Pesa & Cash',
];
