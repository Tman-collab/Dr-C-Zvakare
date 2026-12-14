export type TabId = 'overview' | 'services' | 'about' | 'reviews' | 'location';

export const PRACTICE_INFO = {
  doctorName: 'Dr C Zvakare',
  practiceTitle: 'Dr C Zvakare Specialist Practice',
  specialty: 'Specialist Surgeon',
  city: 'Masvingo, Zimbabwe',
  address: '08 Hughes St, Masvingo, Zimbabwe',
  shortAddress: '08 Hughes St, Masvingo',
  precinct: 'Central Masvingo medical precinct',
  phoneDisplay: '+263 39 226 1206',
  phoneCompact: '(039) 226 1206',
  phoneHref: 'tel:+263392261206',
  whatsappBase: 'https://wa.me/263392261206',
  mapsHref: 'https://maps.google.com/?q=08+Hughes+St,+Masvingo,+Zimbabwe',
  rating: '4.8',
  reviewCount: 31,
  hoursShort: 'Mon–Fri 8:00 AM – 4:00 PM · Sat 8:00 AM – 1:00 PM',
  emergencyNotice:
    'Acute emergency referrals outside consulting hours are attended via Masvingo Provincial Hospital surgical department.',
};

export function buildWhatsAppUrl(message: string): string {
  return `${PRACTICE_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export interface OverviewServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'stethoscope' | 'healing' | 'scissors' | 'activity';
  whatsappMessage: string;
}

export const OVERVIEW_SERVICES: OverviewServiceItem[] = [
  {
    id: 'general-laparoscopic',
    title: 'General & Laparoscopic Surgical Consultations',
    description:
      'Thorough clinical examination, second opinions, and minimally invasive assessment for gallstones, hernias, and abdominal conditions.',
    icon: 'stethoscope',
    whatsappMessage:
      'Hi Dr Zvakare Practice, I would like to inquire about General & Laparoscopic Surgical Consultations',
  },
  {
    id: 'abdominal-soft-tissue',
    title: 'Abdominal & Soft Tissue Surgical Procedures',
    description:
      'Operative care for benign and complex soft tissue pathology, hernia repair, lipoma excisions, and gastrointestinal surgical interventions.',
    icon: 'healing',
    whatsappMessage:
      'Hi Dr Zvakare Practice, I would like to inquire about Abdominal & Soft Tissue Surgical Procedures',
  },
  {
    id: 'minor-outpatient',
    title: 'Minor Outpatient Surgery & Biopsy Evaluations',
    description:
      'In-office minor operative procedures under local anesthesia, diagnostic skin biopsies, lymph node evaluations, and cyst removals.',
    icon: 'scissors',
    whatsappMessage:
      'Hi Dr Zvakare Practice, I would like to inquire about Minor Outpatient Surgery and Biopsy Evaluations',
  },
  {
    id: 'post-surgical-followup',
    title: 'Comprehensive Post-Surgical Follow-up & Wound Care',
    description:
      'Dedicated recovery monitoring, sterile wound dressing assessments, suture removals, and personalized long-term rehabilitation counseling.',
    icon: 'activity',
    whatsappMessage:
      'Hi Dr Zvakare Practice, I would like to inquire about Post-Surgical Follow-up and Wound Care',
  },
];

export interface ClinicalServiceDetail {
  id: string;
  title: string;
  badge?: string;
  summary: string;
  clinicalScope: string;
  icon: 'stethoscope' | 'scissors' | 'clipboard-check' | 'heart-pulse';
  isPrimary?: boolean;
  whatsappMessage: string;
}

export const CORE_CLINICAL_SERVICES: ClinicalServiceDetail[] = [
  {
    id: 'consultations',
    title: 'Specialist Surgical Consultations',
    badge: 'Primary Entry Point',
    summary:
      'In-depth clinical evaluations and diagnostic assessments for general surgical conditions. Receive clear explanations of treatment options, procedure scopes, and personalized recovery pathways.',
    clinicalScope:
      'Comprehensive clinical examination, review of medical history and diagnostic imaging, and formulation of tailored surgical recommendations.',
    icon: 'stethoscope',
    isPrimary: true,
    whatsappMessage:
      'Hi Dr Zvakare Practice, I would like information regarding Surgical Consultations',
  },
  {
    id: 'minor-procedures',
    title: 'Minor Surgical Procedures & Wound Management',
    summary:
      'Precise in-clinic minor surgical treatments performed in a sterile and comfortable environment. Focused on patient comfort, minimal tissue disruption, and rapid healing.',
    clinicalScope:
      'Excision of skin lesions, cyst removals, biopsy sampling, suturing, and specialized clinical wound care.',
    icon: 'scissors',
    whatsappMessage:
      'Hi Dr Zvakare Practice, I would like information regarding Minor Surgical Procedures',
  },
  {
    id: 'pre-op',
    title: 'Pre-Operative Assessments & Surgical Planning',
    summary:
      'Detailed medical optimization and patient preparation prior to scheduled surgical interventions. Ensures full patient understanding, medical safety, and coordinated care.',
    clinicalScope:
      'Pre-surgical health screenings, patient guidance, discussion of surgical outcomes, and coordination with surgical facilities.',
    icon: 'clipboard-check',
    whatsappMessage:
      'Hi Dr Zvakare Practice, I would like information regarding Pre-Operative Assessments',
  },
  {
    id: 'post-op',
    title: 'Post-Operative Follow-Up & Recovery Care',
    summary:
      'Dedicated post-surgical monitoring to track recovery progress and prevent clinical complications. Every patient receives attentive follow-up to support complete healing.',
    clinicalScope:
      'Surgical wound inspection, suture removal, pain management review, and rehabilitation guidance.',
    icon: 'heart-pulse',
    whatsappMessage:
      'Hi Dr Zvakare Practice, I would like information regarding Post-Operative Care',
  },
];

export interface CarePathwayStep {
  step: number;
  title: string;
  subtitle: string;
  detail: string;
  preparation: string;
}

export const CARE_PATHWAY_STEPS: CarePathwayStep[] = [
  {
    step: 1,
    title: 'Consultation',
    subtitle: 'Initial Specialist Evaluation',
    detail:
      'Unhurried clinical examination at 08 Hughes St with direct discussion of symptoms, diagnostic findings, and conservative vs. surgical options.',
    preparation: 'Bring any referral letters, ultrasound scans, lab results, and current medication list.',
  },
  {
    step: 2,
    title: 'Pre-Op Plan',
    subtitle: 'Medical Optimization & Scheduling',
    detail:
      'Clear explanation of the recommended procedure, anaesthetic considerations, expected hospital or clinic stay, and transparent scheduling.',
    preparation: 'Complete any requested blood panels or imaging workups prior to theatre confirmation.',
  },
  {
    step: 3,
    title: 'Procedure',
    subtitle: 'Exacting Surgical Execution',
    detail:
      'Performed either in-rooms under sterile local anaesthesia for minor cases or at coordinated surgical theatre facilities in Masvingo.',
    preparation: 'Follow fasting or medication timing instructions provided during your pre-op review.',
  },
  {
    step: 4,
    title: 'Recovery',
    subtitle: 'Attentive Post-Operative Care',
    detail:
      'Structured wound checks, suture evaluations, pain control review, and direct practice contact throughout your recovery milestones.',
    preparation: 'Attend scheduled dressing and review slots; contact our desk promptly if any symptoms change.',
  },
];

export interface ClinicalPillar {
  id: string;
  title: string;
  description: string;
  icon: 'notes' | 'heart' | 'map-pin' | 'zap';
}

export const OVERVIEW_PILLARS: ClinicalPillar[] = [
  {
    id: 'consultations',
    title: 'Specialist Surgical Consultations & Diagnosis',
    description: 'Rigorous pre-operative diagnosis with patient-tailored guidance.',
    icon: 'notes',
  },
  {
    id: 'management',
    title: 'Pre & Post-Operative Management',
    description: 'Continuous clinical follow-ups prioritizing comfort and recovery.',
    icon: 'heart',
  },
  {
    id: 'location',
    title: 'Convenient Central Location',
    description: 'Centrally situated at 08 Hughes St in Masvingo downtown.',
    icon: 'map-pin',
  },
  {
    id: 'whatsapp',
    title: 'Direct WhatsApp Booking & Triage',
    description: 'Prompt administrative response and consultation slot coordination.',
    icon: 'zap',
  },
];

export interface TrustStandard {
  id: string;
  kicker: string;
  title: string;
  description: string;
  icon: 'heart' | 'parking' | 'healing';
}

export const TRUST_STANDARDS: TrustStandard[] = [
  {
    id: 'bedside',
    kicker: 'Patient-First Care',
    title: 'Compassionate and Attentive Bedside Manner',
    description:
      'Direct, empathetic doctor-patient dialogue, clear surgical risk and benefit counseling, and unhurried consultations that put anxious patients and families at ease.',
    icon: 'heart',
  },
  {
    id: 'accessible',
    kicker: 'Accessible & Central',
    title: 'Central Masvingo Location with On-Site Free Parking',
    description:
      'Conveniently situated at 08 Hughes St in Masvingo downtown. Dedicated, secure on-site free parking ensuring step-free, barrier-free accessibility for pre-op visits and post-op mobility.',
    icon: 'parking',
  },
  {
    id: 'full-cycle',
    kicker: 'Full-Cycle Management',
    title: 'Comprehensive Pre-Operative and Post-Operative Support',
    description:
      'Thorough diagnostic workups, personalized procedural planning, and vigilant follow-up monitoring for seamless surgical wound care, suture evaluations, and clinical recovery.',
    icon: 'healing',
  },
];

export interface PatientReview {
  id: string;
  author: string;
  initials: string;
  context: string;
  date: string;
  rating: number;
  quote: string;
  category: 'outcome' | 'life-saving' | 'care';
  focusLabel: string;
}

export const FEATURED_OVERVIEW_QUOTE: PatientReview = {
  id: 'tendai-overview',
  author: 'Tendai M.',
  initials: 'TM',
  context: 'Masvingo Resident · Surgical Patient',
  date: 'Verified Google Review',
  rating: 5.0,
  quote:
    "Dr C Zvakare handled my condition with exceptional professional competence and genuine empathy. He took time to explain the procedure step-by-step, alleviating my family's anxiety. Recovery was seamless thanks to his diligent follow-up care.",
  category: 'outcome',
  focusLabel: 'Surgical Outcome & Post-Op Follow-Up',
};

export const TRUST_PATIENT_VOICES: PatientReview[] = [
  {
    id: 'tendai-trust',
    author: 'Tendai M.',
    initials: 'TM',
    context: 'Masvingo Resident · Surgical Patient',
    date: 'Verified Google Review',
    rating: 5.0,
    quote:
      'Dr C Zvakare handled my condition with exceptional professional competence and genuine empathy. He took time to explain the procedure step-by-step and answered every question my family had before the theatre.',
    category: 'outcome',
    focusLabel: 'Pre-Operative Clarity & Competence',
  },
  {
    id: 'rudo-trust',
    author: 'Rudo C.',
    initials: 'RC',
    context: 'Consultation & Post-Op Review',
    date: 'Verified Google Review',
    rating: 5.0,
    quote:
      'Clear communication and very reassuring bedside manner during consultation at 08 Hughes St. Post-operative dressing and recovery visits were handled with utmost diligence and kindness.',
    category: 'care',
    focusLabel: 'Post-Op Dressing & Bedside Care',
  },
  {
    id: 'farai-trust',
    author: 'Farai K.',
    initials: 'FK',
    context: 'Family Accompaniment',
    date: 'Verified Google Review',
    rating: 5.0,
    quote:
      'Prompt scheduling via WhatsApp, central location with accessible parking made bringing my elderly mother for surgical review effortless. Excellent clinical professionalism.',
    category: 'care',
    focusLabel: 'Accessible Scheduling & Parking',
  },
];

export const GOOGLE_MAPS_REVIEWS: PatientReview[] = [
  {
    id: 'gm-1',
    author: 'Verified Google Reviewer',
    initials: 'GM',
    context: 'Masvingo',
    date: 'September 15, 2026',
    rating: 5.0,
    quote:
      "I will say this again and again: 'Dr. C. Zvakare is skilled, compassionate, and gave me the best care ever. Perfect outcome, Zero stress. Truly the BEST Surgeon l've met.'",
    category: 'outcome',
    focusLabel: 'Surgical Outcome & Compassionate Care',
  },
  {
    id: 'gm-2',
    author: 'Verified Google Reviewer',
    initials: 'GM',
    context: 'Emergency Care',
    date: 'September 1, 2026',
    rating: 5.0,
    quote: 'He saved my life. To me, he is an Angel send by God.',
    category: 'life-saving',
    focusLabel: 'Life-Saving Surgical Care',
  },
  {
    id: 'gm-3',
    author: 'Verified Google Reviewer',
    initials: 'GM',
    context: 'Patient Referral',
    date: 'September 15, 2026',
    rating: 5.0,
    quote:
      'Dr. C. Zvakare is a top-tier surgeon and l will send or recommend anyone to him without hesitation.',
    category: 'outcome',
    focusLabel: 'Specialist Surgical Recommendation',
  },
  {
    id: 'gm-4',
    author: 'Verified Google Reviewer',
    initials: 'GM',
    context: 'In-Clinic Consultation',
    date: 'September 1, 2026',
    rating: 5.0,
    quote:
      'A place where you feel at home and forget about your sickness through the professional conduct and assurance that Dr. Zvakare gives you.',
    category: 'care',
    focusLabel: 'Bedside Reassurance & Professional Conduct',
  },
];

export interface RegionalDistrict {
  name: string;
  travelWindow: string;
  guidance: string;
}

export const REGIONAL_DISTRICTS: RegionalDistrict[] = [
  {
    name: 'Masvingo Urban',
    travelWindow: '5–15 min within CBD & suburbs',
    guidance:
      'Located centrally at 08 Hughes St with dedicated on-site free parking and step-free reception access.',
  },
  {
    name: 'Masvingo Province',
    travelWindow: 'Regional province-wide coverage',
    guidance:
      'Accepting specialist referrals from district clinics, mission hospitals, and private practitioners across the province.',
  },
  {
    name: 'Gutu',
    travelWindow: 'Approx. 1 hr 15 min via Masvingo–Gutu Rd',
    guidance:
      'Patients traveling from Gutu are advised to confirm consulting slot availability via WhatsApp before departure.',
  },
  {
    name: 'Zaka',
    travelWindow: 'Approx. 1 hr 20 min via Nyika corridor',
    guidance:
      'Bring any local clinic referral notes, ultrasound scans, and medication summaries for same-day evaluation.',
  },
  {
    name: 'Bikita',
    travelWindow: 'Approx. 1 hr 45 min via Mutare–Masvingo Hwy',
    guidance:
      'Morning appointment slots are recommended for Bikita patients to allow comfortable return travel the same day.',
  },
  {
    name: 'Chiredzi',
    travelWindow: 'Approx. 2 hrs 30 min via Ngundu–Chiredzi Rd',
    guidance:
      'Confirm availability with our desk via WhatsApp prior to setting off so imaging and consultation are coordinated seamlessly.',
  },
  {
    name: 'Surrounding districts',
    travelWindow: 'Chivi, Mwenezi & neighbouring corridors',
    guidance:
      'Message our reception team in advance if you need coordinated follow-up timing or post-operative review scheduling.',
  },
];

export const CONSULTING_SCHEDULE = [
  {
    days: 'Monday to Friday',
    detail: 'General & Specialist Clinic',
    hours: '8:00 AM – 4:00 PM',
    closed: false,
  },
  {
    days: 'Saturday',
    detail: 'Morning Appointments',
    hours: '8:00 AM – 1:00 PM',
    closed: false,
  },
  {
    days: 'Sunday & Public Holidays',
    detail: 'Scheduled Rest / On-Call Surgery',
    hours: 'Closed (Emergency Referral)',
    closed: true,
  },
];
