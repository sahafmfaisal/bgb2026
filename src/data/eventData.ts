export interface Speaker {
  id: string;
  name: string;
  role: string;
  organization: string;
  sessionTitle: string;
  sessionCategory: string;
  bio: string;
  image: string;
  isKeynote?: boolean;
}

export interface AgendaItem {
  time: string;
  title: string;
  speaker?: string;
  description: string;
  category: 'inauguration' | 'talk' | 'wellness' | 'workshop' | 'break' | 'ceremony';
  location?: string;
}

export interface TicketPlan {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  badge?: string;
  highlighted?: boolean;
  features: string[];
  ctaText: string;
  registrationUrl: string;
}

export interface GalleryEdition {
  year: string;
  title: string;
  imageCount: number;
  description: string;
  coverImage: string;
  images: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'tickets' | 'agenda' | 'venue';
}

export const EVENT_DETAILS = {
  name: "Beyond Glass Barriers '26",
  shortName: "BGB '26",
  tagline: "A flagship event by IEEE WIE AG Malabar Subsection",
  host: "IEEE SB GEC Palakkad",
  organizer: "IEEE WIE AG Malabar Subsection",
  date: "20 September 2026",
  formattedDate: "September 20, 2026",
  isoDate: "2026-09-20T09:00:00+05:30",
  time: "9:00 AM – 5:00 PM IST",
  venue: "GEC Palakkad",
  venueFull: "Government Engineering College Palakkad, Mannampatta, Sreekrishnapuram, Kerala 678633",
  eligibility: "Open to Everyone (IEEE & Non-IEEE)",
  registrationUrl: "https://vtools.ieee.org", // Configurable IEEE external platform
  contactEmail: "wie@ieeemalabar.org",
  contactPhone: "+91 98765 43210",
  stats: [
    { value: "5+", label: "Past Editions" },
    { value: "1000+", label: "Past Attendees" },
    { value: "20+", label: "Eminent Speakers" },
    { value: "100%", label: "Hands-on & Interactive" },
  ]
};

export const HIGHLIGHTS = [
  {
    icon: "Wrench",
    title: "Hands-on Workshop",
    description: "Engage in creative problem-solving with our 'Make Out of Waste' practical innovation workshop."
  },
  {
    icon: "Sparkles",
    title: "High-Impact Talks",
    description: "Inspirational sessions led by senior leaders carving paths in top tech industries & academia."
  },
  {
    icon: "HeartHandshake",
    title: "Mental Wellness & Open Mic",
    description: "Interactive sessions on mental well-being and gender equality in STEM hosted by Amae Foundation."
  },
  {
    icon: "Users",
    title: "1-on-1 Networking",
    description: "Connect with engineering peers, industry mentors, and passionate women leaders."
  },
  {
    icon: "Award",
    title: "Official IEEE Certificates",
    description: "Receive verifiable IEEE WIE AG Malabar Subsection participation certificates."
  },
  {
    icon: "Gift",
    title: "Goodies & Delegate Kits",
    description: "Exclusive BGB '26 merchandise, event notepad, badge, and curated goodies."
  },
  {
    icon: "Utensils",
    title: "Food & Refreshments",
    description: "Delicious lunch and tea refreshments provided for all registered delegates."
  }
];

export const SPEAKERS: Speaker[] = [
  {
    id: "smitha-g",
    name: "Smitha G",
    role: "Senior Manager",
    organization: "Air India Digital & Technology, Kochi",
    sessionTitle: "Breaking Glass Barriers in Aviation Tech & Digital Leadership",
    sessionCategory: "Talk Session 1 / Chief Guest",
    bio: "Senior technology leader heading digital transformation initiatives at Air India. With extensive experience in enterprise engineering, Smitha brings invaluable wisdom on career acceleration and leadership resilience.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    isKeynote: true
  },
  {
    id: "amae-foundation",
    name: "Amae Foundation",
    role: "Wellness & Social Impact Organization",
    organization: "Amae Foundation",
    sessionTitle: "Mental Wellness & Open Mic on Gender in STEM",
    sessionCategory: "Interactive Wellness & Open Mic",
    bio: "A pioneer organization dedicated to mental health awareness, psychological well-being, and driving inclusive conversations around gender equity in technology and society.",
    image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800",
    isKeynote: false
  },
  {
    id: "workshop-lead",
    name: "Hands-on Innovation Desk",
    role: "Workshop Facilitators",
    organization: "IEEE SB GEC Palakkad",
    sessionTitle: "Make Out of Waste & Take Home Your Ideas",
    sessionCategory: "Interactive Workshop",
    bio: "An immersive 2-hour design thinking and eco-innovation workshop empowering participants to transform raw materials into tangible functional prototypes.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
    isKeynote: false
  },
  {
    id: "speaker-tba-1",
    name: "To Be Announced",
    role: "Eminent Industry Specialist",
    organization: "Top Tech Firm",
    sessionTitle: "Emerging Trends in AI & Engineering Leadership",
    sessionCategory: "Upcoming Expert Session",
    bio: "A stellar speaker profile will be revealed shortly. Stay tuned for updates on our official social media channels!",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    isKeynote: false
  }
];

export const AGENDA: AgendaItem[] = [
  {
    time: "09:00 AM – 09:30 AM",
    title: "Registration & Welcome Check-in",
    description: "Delegate badge collection, welcome kit distribution, and morning networking.",
    category: "break",
    location: "Main Foyer"
  },
  {
    time: "09:30 AM – 10:00 AM",
    title: "Inaugural Ceremony",
    description: "Welcome address by IEEE SB GEC Palakkad & IEEE WIE AG Malabar Subsection leadership.",
    category: "inauguration",
    location: "Main Auditorium"
  },
  {
    time: "10:30 AM – 11:30 AM",
    title: "Talk Session 1: Chief Guest Address",
    speaker: "Smitha G (Air India Digital & Tech)",
    description: "Keynote presentation on navigating technology careers, overcoming barriers, and building leadership identity.",
    category: "talk",
    location: "Main Auditorium"
  },
  {
    time: "11:30 AM – 01:30 PM",
    title: "Mental Wellness & Open Mic Session",
    speaker: "Amae Foundation",
    description: "Interactive session focusing on stress management, self-advocacy, and an open mic platform discussing Gender in STEM.",
    category: "wellness",
    location: "Main Auditorium"
  },
  {
    time: "01:30 PM – 02:30 PM",
    title: "Networking Lunch & Refreshments",
    description: "Gourmet lunch served for all delegates alongside peer-to-peer networking opportunities.",
    category: "break",
    location: "Dining Hall"
  },
  {
    time: "02:30 PM – 04:30 PM",
    title: "Hands-on Workshop: Make Out of Waste",
    speaker: "Workshop Facilitators",
    description: "Practical team innovation workshop. Build, create, and take home your sustainable design prototypes.",
    category: "workshop",
    location: "Innovation Hub / Workshop Hall"
  },
  {
    time: "04:40 PM – 05:00 PM",
    title: "Valedictory Ceremony & Certificate Distribution",
    description: "Closing remarks, delegate feedback, certificate distribution, and group photograph.",
    category: "ceremony",
    location: "Main Auditorium"
  }
];

export const TICKETS: TicketPlan[] = [
  {
    id: "ieee-member",
    name: "IEEE Member Pass",
    price: "₹150",
    numericPrice: 150,
    badge: "Recommended for IEEE Members",
    highlighted: true,
    features: [
      "Access to all Keynote & Expert Talks",
      "Entry to Hands-on Workshop",
      "Mental Wellness & Open Mic Access",
      "Delegate Kit & BGB '26 Goodies",
      "Complimentary Lunch & Refreshments",
      "Official IEEE Participation Certificate",
      "1-on-1 Networking Opportunities"
    ],
    ctaText: "Register as IEEE Member",
    registrationUrl: EVENT_DETAILS.registrationUrl
  },
  {
    id: "non-ieee-member",
    name: "Non-IEEE Pass",
    price: "₹200",
    numericPrice: 200,
    badge: "Open to All Engineering Students & Professionals",
    highlighted: false,
    features: [
      "Access to all Keynote & Expert Talks",
      "Entry to Hands-on Workshop",
      "Mental Wellness & Open Mic Access",
      "Delegate Kit & BGB '26 Goodies",
      "Complimentary Lunch & Refreshments",
      "Official IEEE Participation Certificate",
      "1-on-1 Networking Opportunities"
    ],
    ctaText: "Register as Non-IEEE",
    registrationUrl: EVENT_DETAILS.registrationUrl
  }
];

export const GALLERY_EDITIONS: GalleryEdition[] = [
  {
    year: "2025",
    title: "BGB 2025 — Elevating Voices",
    imageCount: 12,
    description: "Highlights from our recent empowering edition celebrating women innovators and technical minds.",
    coverImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    year: "2024",
    title: "BGB 2024 — Breaking Boundaries",
    imageCount: 15,
    description: "An extraordinary gathering of engineering students, workshops, and leadership dialogues.",
    coverImage: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    year: "2023",
    title: "BGB 2023 — Unstoppable Innovation",
    imageCount: 10,
    description: "Fostering STEM excellence and creating pathways for aspiring female engineers.",
    coverImage: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    year: "2022",
    title: "BGB 2022 — Resilient Futures",
    imageCount: 8,
    description: "Inspiring interactive physical event returning post-pandemic with strong community momentum.",
    coverImage: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    year: "2020",
    title: "BGB 2020 — The Genesis",
    imageCount: 6,
    description: "The inaugural flagship initiative setting the milestone for IEEE WIE AG Malabar Subsection.",
    coverImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&q=80&w=800"
    ]
  }
];

export const ORGANIZERS = [
  {
    id: "wie-malabar",
    name: "IEEE WIE AG Malabar Subsection",
    type: "Flagship Event Organizer",
    badge: "Organizing Committee",
    description: "IEEE Women in Engineering (WIE) Affinity Group Malabar Subsection is a vibrant global network dedicated to promoting women engineers and scientists, and inspiring girls around the world to follow their academic interests in STEM.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    website: "https://wie.ieee.org"
  },
  {
    id: "sb-gec-pkd",
    name: "IEEE SB GEC Palakkad",
    type: "Host Student Branch",
    badge: "Host Venue",
    description: "IEEE Student Branch Government Engineering College Palakkad is an award-winning student branch committed to nurturing technical excellence, student leadership, social innovation, and professional development.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800",
    website: "https://gecskp.ac.in"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Who can register and participate in BGB '26?",
    answer: "Beyond Glass Barriers '26 is open to everyone! Both IEEE members and non-IEEE members—including engineering students, polytechnic students, arts & science students, postgraduates, and working tech professionals—are warmly welcome to attend.",
    category: "general"
  },
  {
    question: "What is included in the registration fee?",
    answer: "Your registration pass includes entry to all talk sessions, hands-on workshop, mental wellness & open mic session, official IEEE participation certificate, delegate kit & exclusive BGB '26 goodies, plus lunch and evening refreshments.",
    category: "tickets"
  },
  {
    question: "Do I need prior experience for the hands-on workshop?",
    answer: "No prior technical prerequisite is required! The 'Make Out of Waste and Take Home Your Ideas' workshop is designed to be interactive, creative, and collaborative for participants of all skill levels.",
    category: "agenda"
  },
  {
    question: "Where is the venue located and how do I reach there?",
    answer: "The event is hosted at Government Engineering College (GEC) Palakkad, located at Sreekrishnapuram, Mannampatta, Kerala. It is well-connected by local bus routes from Palakkad Town, Ottapalam, and Cherpulassery.",
    category: "venue"
  },
  {
    question: "Is IEEE membership mandatory to register at the ₹150 price?",
    answer: "Yes, the ₹150 discounted price is strictly for active IEEE members. Non-IEEE members can register under the standard ₹200 pass. Please ensure you enter your valid IEEE Member Number during registration.",
    category: "tickets"
  },
  {
    question: "Will certificates be provided to all attendees?",
    answer: "Yes, official physical/digital IEEE participation certificates issued by IEEE WIE AG Malabar Subsection and IEEE SB GEC Palakkad will be awarded to all participants upon completion of the event.",
    category: "general"
  }
];
