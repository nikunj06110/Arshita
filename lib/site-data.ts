// Content from "Website changes1.docx". Kept separate from lib/content.ts so
// copy can be edited without touching components.

export const STATS = [
  { id: "families", value: 5000, suffix: "+", label: "Individuals & families supported" },
  { id: "assessments", value: 10000, suffix: "+", label: "Assessments conducted" },
  { id: "workshops", value: 1000, suffix: "+", label: "Workshops delivered" },
] as const;

// Colours here are used only for doodles/icons so the page stays green + cream.
export const DOODLE_COLORS = {
  coral: "#E8707F",
  sun: "#F2B134",
  sky: "#4C93C9",
  violet: "#9B7BE0",
  leaf: "#3F8F63",
  peach: "#F29B6B",
} as const;

export type IconKey =
  | "heart-handshake" | "flask" | "shield-check" | "file-check" | "network" | "trending-up"
  | "message" | "clipboard" | "notebook" | "puzzle" | "scale" | "users"
  | "eye" | "route" | "lightbulb" | "compass" | "book" | "target" | "repeat" | "brain"
  | "monitor" | "building" | "shuffle" | "graduation";

export interface Pillar {
  id: string;
  title: string;
  short: string; // shown in the cycle centre on hover/tap
  detail: string; // full sentence(s)
  icon: IconKey;
  color: string;
}

export const USPS: Pillar[] = [
  {
    id: "families",
    title: "5,000+ Supported",
    short: "Individuals & families supported",
    detail:
      "We have supported more than 5,000 individuals and families through their mental health journeys, meeting every story with care, understanding and respect.",
    icon: "heart-handshake",
    color: DOODLE_COLORS.coral,
  },
  {
    id: "progress",
    title: "Progress-Oriented",
    short: "Goals set together, reviewed often",
    detail:
      "Therapy is a journey. We set meaningful goals together, review progress and make changes when needed so care keeps meeting your needs.",
    icon: "trending-up",
    color: DOODLE_COLORS.leaf,
  },
  {
    id: "rci",
    title: "RCI-Registered",
    short: "RCI-licensed psychologists",
    detail:
      "Our team is made up of RCI-licensed psychologists, creating a safe, respectful space where care is ethical and responsible.",
    icon: "shield-check",
    color: DOODLE_COLORS.sky,
  },
  {
    id: "evidence",
    title: "Evidence-Based",
    short: "Compassionate and grounded in science",
    detail:
      "Our psychologists use evidence-based approaches, thoughtfully adapted to each person's concerns, experiences and goals.",
    icon: "flask",
    color: DOODLE_COLORS.violet,
  },
  {
    id: "assessments",
    title: "Comprehensive Assessments",
    short: "Psychological, cognitive, behavioural, developmental",
    detail:
      "Understanding a person goes beyond symptoms. Our assessments highlight strengths and difficulties, support diagnostic clarity and guide further care.",
    icon: "file-check",
    color: DOODLE_COLORS.sun,
  },
  {
    id: "multi",
    title: "Multidisciplinary",
    short: "Psychiatrists and other professionals",
    detail:
      "When needed, we collaborate with psychiatrists and other healthcare professionals so people and families get the support that best fits.",
    icon: "network",
    color: DOODLE_COLORS.peach,
  },
];

// ── Concerns (doodle grid) ───────────────────────────────────────────
export const CONCERNS = [
  { id: "anxiety", label: "Anxiety", color: DOODLE_COLORS.sun },
  { id: "depression", label: "Depression", color: DOODLE_COLORS.sky },
  { id: "grief", label: "Grief", color: DOODLE_COLORS.violet },
  { id: "transitions", label: "Life Transitions", color: DOODLE_COLORS.leaf },
  { id: "addiction", label: "Addiction", color: DOODLE_COLORS.coral },
  { id: "self-awareness", label: "Self Awareness", color: DOODLE_COLORS.peach },
  { id: "emotion", label: "Emotion Regulation", color: DOODLE_COLORS.sky },
  { id: "trauma", label: "Trauma", color: DOODLE_COLORS.coral },
  { id: "ocd", label: "OCD", color: DOODLE_COLORS.violet },
  { id: "adhd", label: "ADHD", color: DOODLE_COLORS.sun },
] as const;

// ── Team ─────────────────────────────────────────────────────────────
// Profile photos. Mansi: "Profile 2.jpeg", Arshita: "Profile 1.jpeg" (both in /public/images).
export const PROFILE_MANSI = { src: "/images/mansi-team.jpg", pos: "object-[50%_10%]" };
export const PROFILE_ARSHITA = { src: "/images/Profile%201.jpeg", pos: "object-[50%_38%]" };

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  meta: string;
  photo: string | null;
  photoPos?: string;
  /** Mini intro video, e.g. "/videos/mansi-intro.mp4". Leave null until supplied. */
  video: string | null;
  open?: boolean;
}

export const TEAM: TeamMember[] = [
  {
    id: "mansi",
    name: "Dr. Mansi Sharma",
    role: "Founder & Chief Psychologist",
    meta: "RCI Licensed · 12+ years of experience",
    photo: PROFILE_MANSI.src,
    photoPos: PROFILE_MANSI.pos,
    video: null,
  },
  {
    id: "arshita",
    name: "Arshita Sharma",
    role: "Clinical Psychologist (A)",
    meta: "RCI Licensed · 2.5+ years of experience",
    photo: PROFILE_ARSHITA.src,
    photoPos: PROFILE_ARSHITA.pos,
    video: null,
  },
];

export const ARSHITA_QUALIFICATIONS = [
  "Professional Diploma in Clinical Psychology, SGT University",
  "M.Sc. Clinical Psychology, Christ University",
  "B.A. (Hons.) Psychology, Delhi University",
];

// TODO: Dr. Mansi's qualifications and work experience were not in the document.
export const FOUNDER_NOTE = {
  heading: "A note from our founder",
  quote: "“No one should have to navigate life’s challenges alone.”",
  body:
    "I founded Mental Health Matters on one belief: everyone deserves a safe, compassionate space to understand themselves, free of judgment.",
  qualifications: [] as string[],
};

// ── Assessments ──────────────────────────────────────────────────────
export interface AssessmentCategory {
  slug: string;
  title: string;
  icon: IconKey;
  color: string;
  intro: string;
  includes: string[];
  /** Card image on the Assessments page. */
  cover: string;
  /** Photos shown inside the assessment's own page. */
  inside: string[];
}

export const ASSESSMENTS: AssessmentCategory[] = [
  {
    slug: "psychometric",
    title: "Psychometric Assessments",
    icon: "brain",
    color: DOODLE_COLORS.sky,
    intro:
      "Psychometric assessments help understand an individual's cognitive abilities, intellectual functioning, emotional patterns and behavioural functioning. They give a structured understanding of strengths and areas that may need support, and can be useful for clinical evaluation, educational planning and understanding individual needs.",
    cover: "/images/Assessments/psychometric-cover.jpeg",
    inside: ["/images/Assessments/psychometric-inside.jpeg"],
    includes: [
      "MISIC (Malin's Intelligence Scale for Indian Children)",
      "WAIS (Wechsler Adult Intelligence Scale)",
      "Bhatia's Battery of Performance Tests",
      "Raven's Progressive Matrices",
      "Developmental assessments",
      "Cognitive and intellectual functioning assessments",
    ],
  },
  {
    slug: "personality",
    title: "Personality Assessments",
    icon: "eye",
    color: DOODLE_COLORS.violet,
    intro:
      "Personality assessments help explore an individual's characteristic ways of thinking, feeling, behaving and relating to others. They offer insight into personality traits, interpersonal patterns, emotional functioning and possible areas of psychological concern, and can support clinical understanding, diagnosis and treatment planning.",
    cover: "/images/Assessments/personality-cover.jpeg",
    inside: ["/images/Assessments/personality-inside-1.jpeg", "/images/Assessments/personality-inside-2.jpeg", "/images/Assessments/personality-inside-3.jpeg"],
    includes: [
      "MCMI-III (Millon Clinical Multiaxial Inventory)",
      "TCI (Temperament and Character Inventory)",
      "Rorschach Inkblot Test",
      "Thematic Apperception Test (TAT)",
      "House-Tree-Person Test (HTP)",
      "Draw-a-Person Test",
    ],
  },
  {
    slug: "career",
    title: "Career Assessments",
    icon: "compass",
    color: DOODLE_COLORS.leaf,
    intro:
      "Choosing a career can be challenging, especially with many interests, abilities and possibilities to consider. Career assessments help individuals understand their interests, aptitude, personality traits and strengths to make more informed academic and professional choices. They are particularly helpful for students, graduates and people considering a career transition.",
    cover: "/images/Assessments/career-cover.jpeg",
    inside: ["/images/Assessments/career-inside.jpeg"],
    includes: [
      "Career Interest Inventories",
      "Aptitude Assessments",
      "Differential Aptitude Tests",
      "Multiple Intelligence Assessments",
      "Personality-based Career Assessments",
      "Vocational Interest Assessments",
    ],
  },
  {
    slug: "adhd",
    title: "ADHD Assessments",
    icon: "target",
    color: DOODLE_COLORS.sun,
    intro:
      "ADHD assessments help evaluate difficulties related to attention, impulsivity, hyperactivity, organisation and executive functioning, and how these affect academic, professional and everyday life. A comprehensive evaluation considers developmental history, clinical interviews, behavioural observations and standardised tools.",
    cover: "/images/Assessments/adhd-cover.jpeg",
    inside: ["/images/Assessments/adhd-inside.jpeg", "/images/Assessments/adhd-inside-2.jpeg"],
    includes: [
      "Conners Rating Scales",
      "DIVA-5 (Diagnostic Interview for ADHD in Adults)",
      "Vanderbilt ADHD Diagnostic Rating Scales",
      "ADHD Rating Scale",
      "Executive Functioning Assessments",
      "Behavioural and developmental history",
    ],
  },
  {
    slug: "ocd",
    title: "OCD Assessments",
    icon: "repeat",
    color: DOODLE_COLORS.coral,
    intro:
      "OCD assessments help identify the nature, frequency and severity of obsessive thoughts and compulsive behaviours, and how intrusive thoughts, repetitive behaviours and anxiety affect daily functioning and quality of life. Findings help clinicians understand symptom patterns and plan appropriate interventions.",
    cover: "/images/Assessments/ocd-cover.jpeg",
    inside: [],
    includes: [
      "Y-BOCS (Yale-Brown Obsessive Compulsive Scale)",
      "Obsessional Beliefs Questionnaire (OBQ)",
      "Clinical interviews",
      "Symptom severity and functional impairment assessments",
    ],
  },
  {
    slug: "emotional-behavioural",
    title: "Emotional & Behavioural Assessments",
    icon: "heart-handshake",
    color: DOODLE_COLORS.peach,
    intro:
      "These assessments explore emotional difficulties and behavioural patterns that may be affecting relationships, academic performance, work or everyday life. They help clinicians understand symptoms, their severity and their impact on functioning, supporting further evaluation and treatment planning.",
    cover: "/images/Assessments/emotional-cover.jpeg",
    inside: ["/images/Assessments/emotional-inside.jpeg"],
    includes: [
      "Beck Depression Inventory (BDI)",
      "Beck Anxiety Inventory (BAI)",
      "DASS-21",
      "Hamilton Anxiety Rating Scale (HAM-A)",
      "Hamilton Depression Rating Scale (HAM-D)",
      "Strengths and Difficulties Questionnaire (SDQ)",
    ],
  },
];

// ── Pricing ──────────────────────────────────────────────────────────
// Amounts in INR. NRI rates are shown in INR too — confirm if NRI should be in another currency.
export const PRICING = [
  {
    id: "mansi",
    name: "Dr. Mansi Sharma",
    role: "RCI Licensed · 12+ years of experience",
    photo: PROFILE_MANSI.src,
    photoPos: PROFILE_MANSI.pos,
    indian: { individual: 3000, couple: 5000 },
    nri: { individual: 5000, couple: 7000 },
  },
  {
    id: "arshita",
    name: "Arshita Sharma",
    role: "Clinical Psychologist (A) · RCI Licensed · 2.5+ years of experience",
    photo: PROFILE_ARSHITA.src,
    photoPos: PROFILE_ARSHITA.pos,
    indian: { individual: 2000, couple: 3500 },
    nri: { individual: 3000, couple: 5000 },
  },
];

// ── Training & internships ───────────────────────────────────────────
export const TRAINING_LEARN: Pillar[] = [
  { id: "rapport", title: "Rapport & Interviewing", short: "Therapeutic rapport and interviewing skills", detail: "Therapeutic rapport and interviewing skills.", icon: "message", color: DOODLE_COLORS.coral },
  { id: "assess", title: "Assessments & Reports", short: "Psychological assessments and report writing", detail: "Psychological assessments and report writing.", icon: "clipboard", color: DOODLE_COLORS.sky },
  { id: "history", title: "Case History & MSE", short: "Case history and mental status examination", detail: "Case history and mental status examination.", icon: "notebook", color: DOODLE_COLORS.sun },
  { id: "formulation", title: "Formulation & Planning", short: "Case formulation and intervention planning", detail: "Case formulation and intervention planning.", icon: "puzzle", color: DOODLE_COLORS.violet },
  { id: "ethics", title: "Ethics & Boundaries", short: "Clinical ethics and professional boundaries", detail: "Clinical ethics and professional boundaries.", icon: "scale", color: DOODLE_COLORS.leaf },
  { id: "cases", title: "Case Discussions", short: "Case discussions and supervised exposure", detail: "Case discussions and supervised exposure.", icon: "users", color: DOODLE_COLORS.peach },
];

export const INTERNSHIP_FORMATS = [
  { id: "online", title: "Online", icon: "monitor" as IconKey },
  { id: "offline", title: "Offline", icon: "building" as IconKey },
  { id: "hybrid", title: "Hybrid", icon: "shuffle" as IconKey },
];

export const WORKSHOP_THERAPIES = ["CBT", "DBT", "ACT", "REBT"];

export const SUPERVISION_AREAS: Pillar[] = [
  { id: "case-disc", title: "Case Discussions", short: "Case discussions", detail: "Case discussions.", icon: "users", color: DOODLE_COLORS.coral },
  { id: "conceptual", title: "Conceptualisation", short: "Case conceptualisation and formulation", detail: "Case conceptualisation and formulation.", icon: "puzzle", color: DOODLE_COLORS.violet },
  { id: "interventions", title: "Planning Interventions", short: "Planning interventions", detail: "Planning interventions.", icon: "route", color: DOODLE_COLORS.sky },
  { id: "reviewing", title: "Reviewing Plans", short: "Reviewing treatment plans", detail: "Reviewing treatment plans.", icon: "clipboard", color: DOODLE_COLORS.sun },
  { id: "diagnostic", title: "Assessment & Diagnosis", short: "Assessment and diagnostic understanding", detail: "Assessment and diagnostic understanding.", icon: "file-check", color: DOODLE_COLORS.leaf },
  { id: "self", title: "Self Awareness", short: "Developing self awareness", detail: "Developing self awareness.", icon: "eye", color: DOODLE_COLORS.peach },
  { id: "ethical", title: "Ethical Dilemmas", short: "Discussing ethical dilemmas", detail: "Discussing ethical dilemmas.", icon: "scale", color: DOODLE_COLORS.coral },
  { id: "reflective", title: "Reflective Practice", short: "Therapeutic challenges and reflective practice", detail: "Therapeutic challenges and reflective practice.", icon: "lightbulb", color: DOODLE_COLORS.sun },
];

// ── Collaborations ───────────────────────────────────────────────────
export interface Engagement {
  name: string;
  place?: string;
  text: string;
}

export const COLLAB_GROUPS: { id: string; title: string; icon: IconKey; color: string; items: Engagement[] }[] = [
  {
    id: "education",
    title: "Education & Student Wellbeing",
    icon: "graduation",
    color: DOODLE_COLORS.sky,
    items: [
      { name: "St. Michael's School", place: "Gurugram", text: "Student wellbeing, mental health awareness and safer, more supportive environments: expressing emotions and behaviours, handling exam stress, and understanding reckless, impulsive behaviours such as alcohol, drugs and driving." },
      { name: "The Shri Ram School", place: "Gurugram", text: "Workshops building emotional awareness and practical ways to navigate everyday psychological challenges." },
      { name: "Doon Cambridge School", place: "Haridwar", text: "Interactive workshops on stress and anger management: understanding emotions, recognising triggers and building healthier responses." },
      { name: "Board Examination Stress Management", place: "Classes X & XII", text: "Understanding stress, managing academic pressure, healthier coping and approaching exams with greater emotional balance." },
    ],
  },
  {
    id: "community",
    title: "Community & Institutional Engagements",
    icon: "users",
    color: DOODLE_COLORS.coral,
    items: [
      { name: "Rashtrapati Bhavan", text: "Multiple awareness and stress management workshops, including one on managing the stress experienced by families of soldiers." },
      { name: "Father Angel School", text: "Mental health and emotional wellbeing engagements encouraging awareness and self-understanding." },
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare & Professional Collaborations",
    icon: "flask",
    color: DOODLE_COLORS.leaf,
    items: [
      { name: "Tata 1mg", text: "Collaborative engagement in the healthcare space, recognising the link between psychological wellbeing and overall health." },
      { name: "IHM, Pusa Road", text: "Interactive workshops on psychological wellbeing and practical skills, including anger management and emotional regulation." },
    ],
  },
];

export const WORKSHOP_THEMES: Pillar[] = [
  { id: "stress", title: "Stress Management", short: "Understanding stress and coping", detail: "Understanding stress, recognising its impact and learning practical ways to cope.", icon: "lightbulb", color: DOODLE_COLORS.coral },
  { id: "academic", title: "Academic Pressure & Exam Anxiety", short: "Supporting students through exams", detail: "Supporting students through the demands and expectations around examinations.", icon: "book", color: DOODLE_COLORS.sky },
  { id: "anger", title: "Anger Management", short: "Triggers and healthier expression", detail: "Understanding triggers, emotional responses and healthier ways of expressing anger.", icon: "scale", color: DOODLE_COLORS.sun },
  { id: "wellbeing", title: "Emotional Wellbeing", short: "Awareness, needs and coping skills", detail: "Building awareness of emotions, recognising personal needs and developing coping skills.", icon: "heart-handshake", color: DOODLE_COLORS.violet },
  { id: "family", title: "Family Wellbeing", short: "Families with unique stressors", detail: "Acknowledging the emotional experiences of families navigating unique responsibilities and stressors.", icon: "users", color: DOODLE_COLORS.leaf },
  { id: "awareness", title: "Mental Health Awareness", short: "Conversations without stigma", detail: "Making psychological concepts easier to understand and encouraging conversations without stigma.", icon: "message", color: DOODLE_COLORS.peach },
];

// ── Policies ─────────────────────────────────────────────────────────
export interface PolicySection {
  title: string;
  icon: IconKey;
  intro?: string;
  points: string[];
}

export interface PolicyDoc {
  title: string;
  lead: string[];
  sections: PolicySection[];
  closing: string;
}

export const TERMS: PolicyDoc = {
  title: "Terms & Conditions",
  lead: [
    "Welcome to Mental Health Matters. By accessing our website, booking an appointment or using our services, you agree to the following terms and conditions. We encourage you to read them carefully before proceeding.",
  ],
  sections: [
    { title: "Appointments and Bookings", icon: "clipboard", points: [
      "All appointments are subject to availability and confirmation by our team.",
      "An appointment is considered confirmed once the booking process and applicable payment requirements have been completed.",
      "Clients are requested to provide accurate contact details and relevant information while booking an appointment.",
      "Please arrive on time for your scheduled session.",
    ]},
    { title: "Fees and Payments", icon: "scale", points: [
      "Session fees will be communicated at the time of booking.",
      "Payments must be completed within the stipulated timeframe to confirm an appointment.",
      "Fees may vary depending on the type of consultation, assessment or service being availed.",
      "Any changes to the fee structure will be communicated in advance.",
    ]},
    { title: "Confidentiality and Privacy", icon: "shield-check", points: [
      "All information shared during consultations and therapy sessions is treated with confidentiality and handled in accordance with applicable professional and legal standards.",
      "There may be circumstances where confidentiality must be limited, such as concerns involving immediate risk of harm to oneself or others, safeguarding concerns, or situations where disclosure is required by law.",
    ]},
    { title: "Nature of Services", icon: "heart-handshake", points: [
      "Mental Health Matters provides psychological consultations, psychotherapy, psychological assessments, counselling and related mental health services.",
      "Our services are intended to support mental health and well-being. Outcomes may vary from person to person, and no specific therapeutic result or timeline can be guaranteed.",
    ]},
    { title: "Online Consultations", icon: "monitor", intro: "For online sessions, clients are expected to ensure:", points: [
      "A stable internet connection.",
      "A private and comfortable space.",
      "Access to a suitable device with working audio and video facilities.",
      "The client is responsible for maintaining privacy at their end during online sessions.",
    ]},
    { title: "Assessments and Reports", icon: "file-check", points: [
      "Psychological assessments are conducted based on clinical requirements and professional judgement.",
      "Assessment reports and feedback are shared in accordance with the nature of the assessment and applicable professional guidelines.",
      "Assessment findings should be interpreted within the broader clinical context and not in isolation.",
      "Assessment reports and feedback are generally shared within 7–14 working days following completion of the assessment, depending on its nature, complexity and requirements.",
    ]},
    { title: "Professional Boundaries", icon: "scale", points: [
      "Clients are expected to maintain respectful communication with psychologists and other members of the organisation. Any harassment, inappropriate communication or violation of professional boundaries will be addressed appropriately.",
    ]},
    { title: "Emergency Situations", icon: "lightbulb", points: [
      "Our services are not intended to replace emergency mental health or medical care. If you or someone around you is experiencing an immediate crisis or is at risk of harm, please contact local emergency services or visit the nearest emergency department.",
    ]},
    { title: "Changes to Terms", icon: "shuffle", points: [
      "Mental Health Matters reserves the right to update these terms and conditions when required. Any revised terms will be published on this website.",
    ]},
  ],
  closing: "For questions or clarification regarding these terms, please contact our team.",
};

export const CANCELLATION: PolicyDoc = {
  title: "Cancellation, Rescheduling & Refund Policy",
  lead: [
    "At Mental Health Matters, every appointment is scheduled with dedicated time and preparation from our psychologists. When an appointment is booked, that time is reserved specifically for you.",
    "We understand that unforeseen circumstances can arise. However, timely communication regarding cancellations and rescheduling helps us manage appointments fairly and make slots accessible to others who may need support.",
  ],
  sections: [
    { title: "Cancellation Notice", icon: "clipboard", points: [
      "Clients are requested to provide at least 24–48 hours' notice if they wish to cancel or reschedule an appointment.",
      "Wherever possible, cancellations should be communicated 48 hours in advance.",
      "Requests made with less than 24 hours' notice may be treated as late cancellations and may be subject to the applicable session fee.",
    ]},
    { title: "Emergency Cancellations", icon: "lightbulb", points: [
      "We understand that genuine emergencies and unexpected situations can occur.",
      "In such circumstances, clients are requested to inform us at least 2–4 hours before the scheduled appointment, wherever possible.",
      "Emergency requests will be considered case by case. Repeated last-minute cancellations, even when communicated as emergencies, may require a discussion with the concerned psychologist regarding future bookings.",
    ]},
    { title: "Late Cancellations and No-Shows", icon: "target", points: [
      "Cancellations made immediately before the session or without adequate notice are considered late cancellations.",
      "Failure to attend a scheduled appointment without prior communication will be treated as a no-show.",
      "Fees for immediate cancellations and no-shows are non-refundable.",
      "Once a session slot has been reserved and the cancellation falls within the late cancellation period, the applicable session fee may be retained.",
    ]},
    { title: "Repeated Cancellations and Rescheduling", icon: "repeat", points: [
      "Consistency is an important part of the therapeutic process. Repeated cancellations or frequent rescheduling can interrupt continuity of care and limit availability for other clients.",
      "We request clients to be mindful while scheduling sessions and avoid repeated or habitual cancellations.",
      "In cases of frequent cancellations or rescheduling, Mental Health Matters reserves the right to review future booking arrangements, including the availability of preferred slots.",
    ]},
    { title: "Refund Policy", icon: "scale", points: [
      "Fees paid for sessions cancelled immediately before the appointment or missed without prior notice are non-refundable.",
      "Refunds are generally not applicable for late cancellations.",
      "Any eligible refund arising from exceptional circumstances will be reviewed by management case by case.",
      "If an appointment is cancelled by the psychologist or by Mental Health Matters, an alternative appointment or an appropriate refund will be offered.",
    ]},
    { title: "Late Arrival", icon: "route", points: [
      "Clients are requested to join or arrive at the scheduled time.",
      "If a client arrives late, the session may still conclude at the originally scheduled time, depending on the psychologist's availability. Arrivals more than 15 minutes late may be treated as a missed appointment, and the session may be cancelled without a refund.",
    ]},
    { title: "How to Cancel or Reschedule", icon: "message", points: [
      "To cancel or reschedule an appointment, please contact our team through the official communication channels shared at the time of booking.",
    ]},
  ],
  closing:
    "We appreciate your understanding and cooperation in helping us maintain a consistent and respectful therapeutic environment.",
};

export const PRIVACY: PolicyDoc = {
  title: "Privacy Policy",
  lead: [
    "At Mental Health Matters, we understand that seeking psychological support involves sharing personal and sometimes sensitive information. Protecting your privacy and maintaining your trust are important to us.",
    "This policy explains how we collect, use, store and protect information shared through our website and services.",
  ],
  sections: [
    { title: "Information We Collect", icon: "notebook", intro: "Depending on the services you access, we may collect:", points: [
      "Name, age, contact number and email address.",
      "Appointment and booking details.",
      "Information shared through enquiry and intake forms.",
      "Relevant psychological, personal or clinical information required for consultations and assessments.",
      "Payment and transaction-related information.",
    ]},
    { title: "How We Use Your Information", icon: "target", intro: "The information collected may be used to:", points: [
      "Respond to enquiries and appointment requests.",
      "Schedule and manage consultations.",
      "Provide psychological services and assessments.",
      "Maintain clinical records where required.",
      "Communicate relevant updates regarding appointments and services.",
      "Improve our website and service delivery.",
    ]},
    { title: "Confidentiality of Clinical Information", icon: "shield-check", points: [
      "Information shared during therapy, consultations and assessments is handled with professional confidentiality.",
      "Clinical records are accessed only by authorised individuals involved in providing or administering the relevant services, subject to applicable professional and legal requirements.",
      "Confidentiality may be limited in situations involving serious risk of harm, safeguarding concerns or legal obligations requiring disclosure.",
    ]},
    { title: "Information Sharing", icon: "network", points: [
      "We do not sell personal information to third parties.",
      "Information may be shared where necessary for service delivery, with appropriate consent, or where disclosure is required or permitted under applicable law.",
    ]},
    { title: "Data Security", icon: "shield-check", points: [
      "We take reasonable measures to protect personal information against unauthorised access, misuse, loss or disclosure. However, no online platform or method of electronic transmission can be guaranteed to be completely secure.",
    ]},
    { title: "Cookies and Website Usage", icon: "monitor", points: [
      "Our website may use cookies or similar technologies to understand website traffic, improve functionality and enhance the user experience.",
      "You may manage cookie preferences through your browser settings.",
    ]},
    { title: "Your Rights", icon: "eye", points: [
      "You may contact us to request access to, correction of or clarification regarding your personal information, subject to applicable laws and professional record-keeping requirements.",
    ]},
    { title: "Updates to This Policy", icon: "shuffle", points: [
      "This Privacy Policy may be updated from time to time. Any changes will be reflected on this page.",
    ]},
  ],
  closing:
    "For questions or concerns regarding your privacy, please contact Mental Health Matters through our official communication channels.",
};

// ── Video reviews ────────────────────────────────────────────────────
// Add entries as videos arrive (files in /public/videos), faces blurred beforehand.
export const VIDEO_REVIEWS: { id: string; src: string; poster?: string; caption?: string }[] = [];

// Pictures shown when a service card opens (one or more per service).
export const SERVICE_PHOTOS: Record<string, string[]> = {
  "individual-therapy": ["/images/Assessments/service-individual.jpeg"],
  assessments: ["/images/illustrations/assessments.jpg"],
  "child-adolescent": ["/images/illustrations/child-adolescent.jpg"],
  "group-therapy": ["/images/Assessments/service-group.jpeg"],
  "couples-family": ["/images/illustrations/couple.jpg", "/images/illustrations/family.jpg"],
  "trauma-grief": ["/images/illustrations/trauma-grief.jpg"],
  "parent-guidance": ["/images/illustrations/parent-guidance.jpg"],
  "early-intervention": ["/images/illustrations/early-intervention.jpg"],
};

// Illustrations for the Careers pages.
export const CAREER_PHOTOS = {
  supervision: "/images/illustrations/supervision.jpg",
  internship: "/images/illustrations/internship.jpg",
};

// Dr. Mansi's areas of work on the About page.
export const MANSI_AREAS: { label: string; icon: IconKey; image?: string }[] = [
  { label: "Relationship & Marital Concerns", image: "/images/illustrations/couple.jpg", icon: "users" },
  { label: "Couple & Family Counselling", image: "/images/illustrations/family.jpg", icon: "heart-handshake" },
  { label: "Parenting & Parent-Child Relationships", image: "/images/illustrations/parent-guidance.jpg", icon: "puzzle" },
  { label: "Anxiety, Stress & Overthinking", image: "/images/illustrations/anxiety.svg", icon: "brain" },
  { label: "Depression & Mood-Related Concerns", image: "/images/illustrations/depression.svg", icon: "lightbulb" },
  { label: "Personality & Emotional Regulation", image: "/images/illustrations/assessments.jpg", icon: "scale" },
  { label: "Trauma, Grief & Loss", image: "/images/illustrations/trauma-grief.jpg", icon: "shield-check" },
  { label: "OCD & Obsessive-Compulsive Concerns", image: "/images/illustrations/ocd.svg", icon: "repeat" },
  { label: "Child & Adolescent Mental Health", image: "/images/illustrations/child-adolescent.jpg", icon: "eye" },
  { label: "ADHD & Behavioural Difficulties", image: "/images/illustrations/early-intervention.jpg", icon: "target" },
  { label: "Addiction & Dependency", image: "/images/illustrations/addiction.svg", icon: "shuffle" },
  { label: "Anger Management", image: "/images/illustrations/anger-management.svg", icon: "flask" },
  { label: "Self-Esteem & Self-Worth", image: "/images/illustrations/self-esteem.svg", icon: "trending-up" },
  { label: "Interpersonal & Social Difficulties", image: "/images/Assessments/service-group.jpeg", icon: "message" },
  { label: "Academic & Career-Related Concerns", image: "/images/illustrations/academic-career.svg", icon: "graduation" },
  { label: "Life Transitions & Adjustment Difficulties", image: "/images/illustrations/life-transitions.svg", icon: "route" },
  { label: "Personal Growth & Self-Discovery", image: "/images/illustrations/personal-growth.svg", icon: "compass" },
];

// Arshita's introduction on the About page.
export const ARSHITA_NOTE = {
  quote: "Learning to meet yourself with curiosity, rather than judgement.",
  intro:
    "Hi, I'm Arshita, a Licensed Psychologist at Mental Health Matters. I believe therapy is a space where we learn to understand ourselves with greater compassion, explore our experiences without judgement, and make room for meaningful change. My approach is rooted in empathy, curiosity and evidence-based therapies.",
  areas: [
    { label: "Anxiety, stress & overthinking", image: "/images/illustrations/anxiety.svg", icon: "brain" },
    { label: "Depression & low mood", image: "/images/illustrations/depression.svg", icon: "heart-handshake" },
    { label: "Relationship & family concerns", image: "/images/illustrations/family.jpg", icon: "users" },
    { label: "Grief, loss & life transitions", image: "/images/illustrations/life-transitions.svg", icon: "route" },
    { label: "Self-esteem & self-worth", image: "/images/illustrations/self-esteem.svg", icon: "target" },
    { label: "Emotional regulation & anger management", image: "/images/illustrations/anger-management.svg", icon: "scale" },
    { label: "Trauma & difficult life experiences", image: "/images/illustrations/trauma-grief.jpg", icon: "shield-check" },
    { label: "Addiction & behavioural concerns", image: "/images/illustrations/addiction.svg", icon: "repeat" },
    { label: "Academic pressure & career-related stress", image: "/images/illustrations/academic-career.svg", icon: "graduation" },
    { label: "Personal growth & self-discovery", image: "/images/illustrations/personal-growth.svg", icon: "compass" },
    { label: "Adolescent & child mental health", image: "/images/illustrations/child-adolescent.jpg", icon: "puzzle" },
    { label: "Couple & interpersonal concerns", image: "/images/illustrations/couple.jpg", icon: "message" },
  ] as { label: string; icon: IconKey; image?: string }[],
};
