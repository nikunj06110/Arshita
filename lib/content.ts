export interface JourneyStep {
  id: string;
  stepNumber: string;
  title: string;
  shortDesc: string;
  detail: string;
  icon: "phone" | "compass" | "sparkles" | "sprout";
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  icon:
    | "user"
    | "baby"
    | "heart-handshake"
    | "clipboard-check"
    | "users"
    | "circle-dot"
    | "sun"
    | "home";
  angleDeg: number;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  detail: string;
  icon: "shield-check" | "flask" | "file-check" | "network" | "trending-up";
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  icon: "calendar" | "video" | "users" | "brain";
}

export interface PolicyLink {
  id: "privacy" | "refund" | "terms";
  title: string;
  href: string;
}

export const SITE_INFO = {
  brandName: "Mental Health Matters",
  founderName: "Dr. Mansi Sharma",
  credentialBadge: "RCI-Licensed Psychologists",
  phoneDisplay: "+91 98990 80454",
  phoneHref: "tel:+919899080454",
  whatsappNumber: "919899080454",
  whatsappHref:
    "https://wa.me/919899080454?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.",
  address:
    "Office No. 1111, 11th Floor, Ocus Quantum, Sector 51, Gurugram, Haryana 122003",
  facebookHref: "https://www.facebook.com/mentalhealthhmatters",
  // Sanity-powered blog. Set NEXT_PUBLIC_BLOG_URL to the live Sanity blog address.
  blogHref: process.env.NEXT_PUBLIC_BLOG_URL ?? "",
  email: "hellomentalhealthmatters@gmail.com",
  googleReviewsHref:
    "https://www.google.com/search?gs_ssp=eJzj4tVP1zc0TCuqyDPKNik2YLRSNagwtjRIMbRMskgxSEtLMjFLsTKoSEk0TDO1NLIwsUhJMrFMTfGSSSlSyE3MK85UKM5ILMpNVCgorkzOyM_JT88sLgEAIi4a4w&q=dr+mansi+sharma+psychologist&oq=dr+mansi&gs_lcrp=EgZjaHJvbWUqDwgBEC4YJxivARjHARiOBTIGCAAQRRg5Mg8IARAuGCcYrwEYxwEYjgUyCggCEAAYgAQYtAcyBwgDEAAYgAQyBggEEEUYOzIGCAUQRRg9MgYIBhBFGD0yBggHEEUYPdIBCDI3MTJqMGo3qAIAsAIA&sourceid=chrome&source=chrome.ob&ie=UTF-8",
  instagramHref: "https://www.instagram.com/mental_healthh_matters/",
  youtubeHref: "https://www.youtube.com/channel/UCnaGWr8ebxDqo_RZBkzVyLw",
  linkedinHref: "https://www.linkedin.com/in/mental-health-matters-306281454/",
  copyright: "© 2026 Mental Health Matters. All rights reserved.",
};

export const HERO_CONTENT = {
  headline: "Care That Understands. Support That Empowers.",
  subtext:
    "Compassionate, RCI-licensed psychologists in Gurugram and online.",
  primaryCta: "Book a Session",
  secondaryCta: "Our Services",
};

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: "connect",
    stepNumber: "01",
    title: "Connect",
    shortDesc: "Reach out and share what you need",
    detail:
      "Call or message our team and tell us what brings you here.",
    icon: "phone",
  },
  {
    id: "explore",
    stepNumber: "02",
    title: "Explore",
    shortDesc: "Find the support that suits you",
    detail:
      "Look at the counselling, therapy and assessment options and pick an approach suited to your needs.",
    icon: "compass",
  },
  {
    id: "begin",
    stepNumber: "03",
    title: "Begin",
    shortDesc: "Personalised sessions at your pace",
    detail:
      "Start personalised sessions at a pace that feels comfortable.",
    icon: "sparkles",
  },
  {
    id: "grow",
    stepNumber: "04",
    title: "Grow",
    shortDesc: "Review progress, adjust, keep going",
    detail:
      "Goals are reviewed along the way and the plan changes when you need it to.",
    icon: "sprout",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "individual-therapy",
    title: "Individual Therapy",
    summary: "Personalised support for emotional, behavioural and psychological concerns.",
    icon: "user",
    angleDeg: -90,
  },
  {
    id: "child-adolescent",
    title: "Child & Adolescent Care",
    summary: "Support for children and adolescents facing emotional, social or developmental difficulties.",
    icon: "baby",
    angleDeg: -45,
  },
  {
    id: "trauma-grief",
    title: "Trauma & Grief",
    summary: "Compassionate support to process difficult experiences, loss and grief.",
    icon: "heart-handshake",
    angleDeg: 0,
  },
  {
    id: "assessments",
    title: "Assessments",
    summary: "Psychological, cognitive, behavioural and developmental assessments.",
    icon: "clipboard-check",
    angleDeg: 45,
  },
  {
    id: "couples-family",
    title: "Couples & Family",
    summary: "A supportive space to strengthen relationships and communication.",
    icon: "users",
    angleDeg: 90,
  },
  {
    id: "group-therapy",
    title: "Group Therapy",
    summary: "Structured spaces to connect, share experiences and build coping skills.",
    icon: "circle-dot",
    angleDeg: 135,
  },
  {
    id: "early-intervention",
    title: "Early Intervention",
    summary: "Developmental support for communication, social and cognitive skills.",
    icon: "sun",
    angleDeg: 180,
  },
  {
    id: "parent-guidance",
    title: "Parent Guidance",
    summary: "Guidance to understand your child\u2019s needs and handle parenting challenges.",
    icon: "home",
    angleDeg: -135,
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "rci-registered",
    title: "RCI-Registered",
    detail: "Registered clinical psychologists, working in a safe, respectful and ethical space.",
    icon: "shield-check",
  },
  {
    id: "evidence-based",
    title: "Evidence-Based",
    detail: "Approaches grounded in science, adapted to each person\u2019s goals.",
    icon: "flask",
  },
  {
    id: "comprehensive-assessments",
    title: "Comprehensive Assessments",
    detail: "Psychological, cognitive, behavioural and developmental assessments.",
    icon: "file-check",
  },
  {
    id: "multidisciplinary",
    title: "Multidisciplinary",
    detail: "We work with psychiatrists and other professionals when needed.",
    icon: "network",
  },
  {
    id: "progress-oriented",
    title: "Progress-Oriented Care",
    detail: "We set goals together, review progress and adjust as you go.",
    icon: "trending-up",
  },
];

export const FOUNDER_CONTENT = {
  heading: "Meet the Founder",
  quote: "“No one should have to navigate life’s challenges alone.”",
  bio: "Dr. Mansi Sharma (PhD) founded the practice on one belief: everyone deserves a safe, compassionate space to understand themselves, free of judgment.",
  expertiseAreas: [
    "Anxiety",
    "Trauma",
    "Depression",
    "Burnout",
    "Relationships",
    "Grief",
    "Self-Esteem",
  ],
};

// Selected from the public Google reviews (4.9 average, 65 reviews).
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Working here has shown me firsthand what a well-organized and compassionate mental health clinic this is. Dr. Mansi and Ms Arshita genuinely prioritizes quality care and strict confidentiality in everything they do. They provide thoughtful counseling and psychological support tailored to individual needs, backed by responsive communication and a peaceful environment. Both the therapists are warm, approachable, and deeply committed to everyone's well-being—making it a truly supportive space for both clients and the people who work here.",
    author: "Reema Yadav",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "I’ve been working with Dr. Mansi Sharma for several years now, and I can honestly say she has had a meaningful impact on my life. She creates a space that feels safe, non-judgmental, and genuinely supportive, while also helping me challenge my patterns and grow in ways I didn’t think were possible. Her approach is thoughtful, patient, and grounded, and I always leave sessions with more clarity and direction. I’m very grateful for the consistency and care she’s shown over the years, and I would highly recommend her to anyone looking for a therapist who truly listens and helps you move forward. :)",
    author: "Swati Maurya",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "I have been taking therapy with Dr.Mansi for over 3 years now. I love the fact that she’s available in her clinic and online too for therapy sessions. She’s a wonderful doctor. Empathetic , great listener and an even better guide. Every time i have felt anxious , i know i can go to Dr.Mansi and i know i will be stress free post the session. Highly recommend her to anyone who’s looking for a caring , patient and compassionate therapist. So grateful to have found her .",
    author: "SEMREQ",
    rating: 5,
  },
  {
    id: "t4",
    quote:
      "Dr. Mansi is really the sweetest and a very patient therapist. She creates a safe and non-judgmental space where one feels heard and understood. Her insights and practical suggestions have really helped me navigate many situations.",
    author: "Priyanka Makkar",
    rating: 5,
  },
  {
    id: "t5",
    quote:
      "Mansi ma'am is very patient as a therapist. She is a mix of humour and logic. Cant imagine my problems solving without her. Cant thank her enough. Best help. Best support and best beauty with brains.",
    author: "Aayushi Mishra",
    rating: 5,
  },
  {
    id: "t6",
    quote:
      "Mansi is an exceptional therapist. What stood out the most was her genuine empathy and she created a safe, non-judgmental space where I felt truly heard and understood.",
    author: "Shantan Khare",
    rating: 5,
  },
  {
    id: "t7",
    quote:
      "I had recently referred a client to Mansi who was going through extreme anxiety and depression symptoms and happy to see the improvement that has come in him. I would highly recommend her.",
    author: "Anil Kumar",
    rating: 5,
  },
  {
    id: "t8",
    quote:
      "shes a very understanding and kind psychologist. Really helped me manage anxiety and stress and balance out my life. took sessions for a few months and noticed a lot of change in myself.",
    author: "gunanya chaudhary",
    rating: 5,
  },
];

export const GOOGLE_RATING = { score: "4.9", count: 65 } as const;

export const FAQS: FaqItem[] = [
  {
    id: "faq-concerns",
    question: "What concerns can I seek help for?",
    answer:
      "You can reach out to us for support with emotional and behavioural difficulties, anxiety, depression, stress, relationship concerns, family conflicts, parenting challenges, child and adolescent mental health, developmental concerns, ADHD, autism-related concerns, OCD, trauma, grief and difficulties with emotional regulation. Concerns are not limited to this list. We also offer psychological assessments and guidance tailored to individual needs.",
    icon: "brain",
  },
  {
    id: "faq-booking",
    question: "How do I book a consultation?",
    answer:
      "Call or WhatsApp our team, or use the contact page, to talk through your needs and the consultation options.",
    icon: "calendar",
  },
  {
    id: "faq-online",
    question: "Are online sessions available?",
    answer:
      "Yes. Online video sessions are available for individuals and families who prefer to connect remotely.",
    icon: "video",
  },
  {
    id: "faq-who",
    question: "Who can seek support?",
    answer:
      "Children, adolescents, adults and families, depending on the service and the availability of a suitably qualified professional.",
    icon: "users",
  },
  {
    id: "faq-which",
    question: "How do I know which service is right?",
    answer:
      "Share your concerns with our team. We will help you explore a suitable service or point you to the right professional.",
    icon: "brain",
  },
];

export const POLICY_LINKS: PolicyLink[] = [
  { id: "terms", title: "Terms & Conditions", href: "/terms" },
  { id: "refund", title: "Cancellation & Refund Policy", href: "/cancellation-policy" },
  { id: "privacy", title: "Privacy Policy", href: "/privacy-policy" },
];

export interface ServiceDetail {
  description: string;
  suitedFor: string[];
}

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "individual-therapy": {
    description:
      "One-to-one sessions with a clinical psychologist to work through emotional, behavioural and psychological concerns, at a pace that feels right for you.",
    suitedFor: ["Anxiety", "Depression", "Stress and burnout", "Self-esteem"],
  },
  "child-adolescent": {
    description:
      "Age-appropriate support for children and adolescents facing emotional, social or developmental difficulties, with parents involved where it helps.",
    suitedFor: ["Emotional regulation", "School stress", "Behavioural concerns", "Social difficulties"],
  },
  "trauma-grief": {
    description:
      "A steady, compassionate space to process difficult experiences, loss and grief, and to rebuild a sense of safety.",
    suitedFor: ["Loss and bereavement", "Past trauma", "Major life changes"],
  },
  assessments: {
    description:
      "Psychological, cognitive, behavioural and developmental assessments that give a clear picture and guide the next steps in care.",
    suitedFor: ["Cognitive concerns", "Developmental concerns", "Behavioural concerns", "Emotional wellbeing"],
  },
  "couples-family": {
    description:
      "A supportive space for partners and families to strengthen communication, work through recurring conflict and understand one another better.",
    suitedFor: ["Communication", "Relationship conflict", "Family transitions"],
  },
  "group-therapy": {
    description:
      "Structured, facilitated groups where people connect, share experiences and build practical coping skills together.",
    suitedFor: ["Peer support", "Coping skills", "Feeling less alone"],
  },
  "early-intervention": {
    description:
      "Developmental support for young children, focused on communication, social and cognitive skills.",
    suitedFor: ["Communication", "Social skills", "Cognitive development"],
  },
  "parent-guidance": {
    description:
      "Guidance for parents and caregivers to understand a child\u2019s needs and handle everyday parenting challenges with confidence.",
    suitedFor: ["Understanding your child", "Parenting challenges", "Home routines"],
  },
};



export const SESSION_FORMATS = [
  {
    id: "in-person",
    title: "In person, Gurugram",
    detail: "Private, face-to-face sessions at our clinic in Sector 51.",
    icon: "map-pin",
  },
  {
    id: "online",
    title: "Online video",
    detail: "Sessions from wherever you are, for individuals and families.",
    icon: "video",
  },
  {
    id: "discovery",
    title: "Discovery call",
    detail: "A short, no-pressure conversation to find the right service for you.",
    icon: "phone",
  },
] as const;

export const DISCOVERY_CALL = { id: "discovery", title: "15-Min Discovery Call" } as const;

export const BOOKING_MODES = ["Online Video", "In-Person Gurugram"] as const;

// Slot labels shown on the booking page; the team confirms the final time.
export const BOOKING_TIMES = ["10:30 AM", "12:00 PM", "03:30 PM", "05:00 PM", "06:30 PM"] as const;

// Optional per-session details shown in the booking summary. Add `duration`
// and `fee` (e.g. "50 mins", "\u20b91,800") once confirmed; rows appear automatically.
export const SESSION_DETAILS: Record<string, { duration?: string; fee?: string }> = {
  discovery: { duration: "15 mins" },
};
