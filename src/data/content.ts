
export const IMAGES = {
  // Hero and baseline
  hero: "/images/mother.jpg",
  baseline: "/images/baseline.jpg",
  baseline1: "/images/baseline1.jpg",
  baseline2: "/images/baseline2.jpg",
  baseline3: "/images/baseline3.jpg",
  baseline4: "/images/baseline4.jpg",

  // Community and classroom
  community: "/images/outreach.jpg",
  community2: "/images/diapers2.jpg",
  classroom: "/images/class.jpg",
  classroom2: "/images/class1.jpg",

  // Digital skills and training
  digitalSkills: "/images/digital.jpg",
  digitalTraining: "/images/training.jpg",
  digitalTraining3: "/images/training1.jpg",
  digitalTraining4: "/images/training2.jpg",
  digitalTraining5: "/images/training3.jpg",
  digitalTraining6: "/images/training4.jpg",
  digitalTraining7: "/images/training5.jpg",
  digitalTraining8: "/images/training6.jpg",
  womenGroup: "/images/training7.jpg",

  // Maternal and reproductive health
  maternalhealth: "/images/diapers1.jpg",
  reproductiveHealth: "/images/diapers3.jpg",
  reproductiveHealth2: "/images/srhr.jpg",

  // Support and partnerships
  handshake: "/images/support.jpg",
  handshake2: "/images/support1.jpg",
  partnership: "/images/partnership.jpg",
  partnership1: "/images/partnership1.jpg",
  partnership3: "/images/partnership3.jpg",
  partnership5: "/images/partnership5.jpg",
  partnership6: "/images/partnership6.jpg",
  partnership7: "/images/partnership7.jpg",

  // Hospitals
  hospital: "/images/hospital.jpg",
  hospital1: "/images/hospital1.jpg",
  hospital2: "/images/hospital2.jpg",
  hospital4: "/images/hospital4.jpg",
  hospital5: "/images/hospital5.jpg",

  // Mothers and children
  smileWoman: "/images/mothers.jpg",
  laptopChild: "/images/digital.jpg",
  motherChild1: "/images/mother4.jpg",
  motherChild: "/images/about.jpg",
  mother5: "/images/mother5.jpg",
  motherBack: "/images/mother6.jpg",

  // Other activities
  aidsday: "/images/aidsday.png",
  mobilization: "/images/mobilization.jpg",
  mobilization1: "/images/mobilization1.jpg",
  mobilization3: "/images/mobilization3.jpg",
  outreach1: "/images/outreach1.jpeg",
  outreach2: "/images/outreach2.jpg",
  tour: "/images/tour2.jpg",
  mothers1: "/images/mother1.jpg",
  mother2Single: "/images/mother2.jpg",
  mothers2: "/images/mothers2.jpg",
  mothers3: "/images/mothers3.jpg",
  mothers4: "/images/mothers4.jpg",
  mothers5: "/images/mothers5.jpg",
  mothers6: "/images/mothers6.jpg",
  mothers7: "/images/mothers7.jpg",
  mothers8: "/images/mothers8.jpg",

  // Team members
  Member: "/images/director.png",
  Member1: "/images/programs.jpg",
  Member3: "/images/rofella.png",

  // Location
  Kayole: "/images/kayole.jpeg",
  rusinga: "/images/rusinga.jpeg",
} as const;

export const stats = [
  { value: 150, suffix: "+", label: "Young people reached" },
  { value: 100, suffix: "+", label: "Youth & MSMEs trained in digital skills" },
  { value: 5, suffix: "+", label: "Core empowerment pathways" },
  { value: 8, suffix: "+", label: "Years of community work" },
];

export const programs = [
  {
    id: "reproductive-health",
    title: "Reproductive & Maternal Health",
    description: "Promoting access to accurate information, reproductive health education, maternal health support, referrals and community awareness.",
    image: IMAGES.reproductiveHealth,
  },
  {
    id: "young-mothers-empowerment",
    title: "Young Mothers Empowerment",
    description: "Helping young mothers build confidence, life skills, resilience, leadership and practical pathways toward independence.",
    image: IMAGES.motherBack,
  },
  {
    id: "digital-skills",
    title: "Digital Skills & Digital Empowerment",
    description: "Providing digital literacy, digital marketing, AI tools, online work, entrepreneurship and technology skills.",
    image: IMAGES.digitalSkills,
  },
  {
    id: "vocational-skills",
    title: "Vocational & Entrepreneurship Skills",
    description: "Supporting young mothers with practical skills, entrepreneurship knowledge and pathways toward income generation.",
    image: IMAGES.womenGroup,
  },
  {
    id: "psychosocial-support",
    title: "Psychosocial Support",
    description: "Creating safe spaces for young mothers to receive emotional support, counselling referrals, peer support and encouragement.",
    image: IMAGES.handshake,
  },
  {
    id: "community-outreach",
    title: "Community Outreach",
    description: "Taking information, resources, referrals and support directly into communities, schools, health facilities and vulnerable households.",
    image: IMAGES.community,
  },
];

export const stories = [
  {
    id: 1,
    name: "Akinyi M.",
    location: "Kayole, Nairobi",
    program: "Digital Skills",
    excerpt: "With MOCHO i learnt that sometimes, all we need is a little push and support to get back on our feet. I am now able to support my child and family through Saloon work all thanks to the digital skills I learnt from MOCHO and the effort they made for me to get trained on saloon and beauty skills.",
    // image: IMAGES.smileWoman,
    date: "October 2026",
    consentNote: "Published with full informed consent.",
  },
  {
    id: 2,
    name: "Zawadi A.",
    location: "Rusinga Island, Homa Bay",
    program: "Reproductive Health",
    excerpt: "The health education sessions changed how I saw my own body and my rights. I now help other girls in my community understand what MOCHO taught me.",
    // image: IMAGES.womenGroup,
    date: "January 2024",
    consentNote: "Published with full informed consent.",
  },
  {
    id: 3,
    name: "Amina O.",
    location: "Homa Bay County",
    program: "Vocational Skills",
    excerpt: "I learned tailoring and basic business skills. Now I have income for my child's needs. I feel like a provider, not just a survivor.",
    // image: IMAGES.motherBack,
    date: "February 2024",
    consentNote: "Published with full informed consent.",
  },
];

// News article type
export type NewsArticle = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
  content?: string[];
};

export const news: NewsArticle[] = [
  {
    id: 1,
    title: "MOCHO Launches Digital Futures Training for Teen Mothers in Kayole",
    excerpt: "Twenty young mothers in Kayole completed an intensive four-week digital skills program, gaining tools for online entrepreneurship and financial independence.",
    category: "Digital Skills",
    date: "August 2026",
    author: "MOCHO Communications",
    image: IMAGES.digitalTraining4,
  },
  {
    id: 2,
    title: "Community Outreach Reaches 20 Adolescent Girls in Kayole Nairobi area",
    excerpt: "Our latest outreach brought reproductive health education, maternal health kits and psychosocial support to adolescent girls in three villages.",
    category: "Community Outreach",
    date: "July 2026",
    author: "MOCHO Field Team",
    image: IMAGES.community2,
  },
  {
    id: 3,
    title: "MOCHO Partners with Kayole1 & 2 Health Centres to Strengthen awareness & Maternal Health Referrals",
    excerpt: "A new partnership will strengthen maternal health referrals and expand access to antenatal care for young mothers in underserved communities.",
    category: "Partnerships",
    date: "June 2026",
    author: "MOCHO Communications",
    image: IMAGES.partnership,
  },
  {
    id: 4,
    title: "Why Maternal Healthcare Matters for Every Mother",
    excerpt: "Maternal healthcare helps protect women's health during pregnancy, childbirth and after delivery. Learn why antenatal and postnatal care, timely medical attention and community support matter.",
    category: "Maternal Health and Wellbeing",
    date: "December 2026",
    author: "MOCHO Communications",
    image: IMAGES.maternalhealth,
    content: [
      "Maternal healthcare is essential to protecting the health and wellbeing of women during pregnancy, childbirth, and the period after delivery. Access to appropriate healthcare services helps mothers understand their health needs, identify potential complications early, and receive professional support when necessary.",
      "Antenatal care allows pregnant women to receive health assessments, relevant tests, guidance on nutrition, and information about preparing for childbirth. Attending recommended appointments also gives healthcare professionals an opportunity to identify potential risks and provide timely care.",
      "Postnatal care is equally important. After childbirth, mothers need support as their bodies recover and they adjust to caring for their newborns. Healthcare providers can offer guidance on breastfeeding, newborn care, maternal recovery, family planning, and emotional wellbeing.",
      "Despite the importance of these services, some women face barriers such as transport costs, financial difficulties, limited health information, stigma, and the distance to health facilities. Young mothers may experience additional challenges when they lack family support or fear being judged.",
      "Families, community leaders, healthcare workers, and community-based organizations can work together to address these barriers. Sharing accurate information, encouraging timely clinic visits, and helping women connect with appropriate services can contribute to safer motherhood.",
      "It is also important for families to recognize warning signs that require urgent medical attention, including heavy bleeding, difficulty breathing, severe headaches, convulsions, or severe abdominal pain during pregnancy or after childbirth. These symptoms should not be ignored. Anyone experiencing these symptoms should seek urgent medical assessment."
    ],
  },
  {
    id: 5,
    title: "Empowering Young Mothers Through Skills and Economic Opportunities",
    excerpt: "Practical skills, mentorship, financial literacy and access to opportunities can help young mothers build confidence and work towards greater economic independence.",
    category: "Economic Empowerment and Community Development",
    date: "December 2026",
    author: "MOCHO Communications",
    image: IMAGES.womenGroup,
    content: [
      "Economic empowerment is an important step towards helping young mothers build stable and independent lives. For many young women, raising a child while facing financial difficulties can make it challenging to continue their education, access healthcare, or pursue employment opportunities.",
      "Providing young mothers with practical skills, mentorship, and opportunities for income generation can help them overcome some of these challenges. Skills training in areas such as digital literacy, entrepreneurship, tailoring, financial management, and other vocational fields can open pathways to employment and self-employment.",
      "However, empowerment goes beyond teaching skills. Young mothers also need access to supportive networks, market opportunities, information about available resources, and guidance on how to turn their skills into sustainable sources of income.",
      "Financial literacy is another important component. Learning how to budget, save, manage expenses, and plan for the future can help young mothers make informed financial decisions for themselves and their children.",
      "Community organizations, businesses, training institutions, and government agencies can contribute by providing mentorship, training opportunities, referrals, and partnerships that create pathways to economic independence.",
      "At MotherChild Health Organization (MOCHO), supporting vulnerable girls and young women through empowerment initiatives aligns with the broader goal of helping them lead healthier, safer, and more dignified lives."
    ],
  },
];

export const events = [
  {
    id: 1,
    title: "Digital Skills Training",
    date: "July 2, 2026",
    time: "10:00 AM – 1:00 PM",
    location: "Kayole Community Centre, Nairobi",
    description: "Our Digitall skills training for young mothers cohort 1 began with a group of eager trainees.",
    status: "Ongoing" as const,
    image: IMAGES.digitalTraining4,
  },
  {
    id: 2,
    title: "Menstrual Health Awareness Campaign",
    date: "October 5, 2026",
    time: "10:00 AM – 1:00 PM",
    location: "Kayole2, Nairobi County",
    description: "A community-wide menstrual health awareness day combining education, kit distribution and a safe space conversation with adolescent girls.",
    status: "Completed" as const,
    image: IMAGES.reproductiveHealth2,
  },
  {
    id: 3,
    title: "World Aids Day Community Forum",
    date: "December 1, 2027",
    time: "10:00 AM – 4:00 PM",
    location: "Kayole 2, Nairobi County",
    description: "A full-day forum where young mothers will get senitization on HIV/AIDS, Causes and Stigma.",
    status: "Upcoming" as const,
    image: IMAGES.aidsday,
  },
];

export type GalleryItem = {
  id: string;
  src: string;
  caption: string;
  category: string;
  mediaType: "image" | "video";
  date?: string;
  location?: string;
};

// Keep one record per photograph. For future videos, use the same fields and
// set mediaType: "video" (and src to the video URL); no gallery redesign is needed.
export const galleryItems: GalleryItem[] = [
  // Community outreach and mobilization
  { id: "outreach-1", src: IMAGES.community, caption: "Community outreach", category: "Outreach", mediaType: "image" },
  { id: "outreach-2", src: IMAGES.outreach1, caption: "Community mobilization", category: "Outreach", mediaType: "image" },
  { id: "outreach-3", src: IMAGES.outreach2, caption: "Community engagement", category: "Outreach", mediaType: "image" },
  { id: "mobilization-1", src: IMAGES.mobilization, caption: "Community mobilization activities", category: "Outreach", mediaType: "image" },
  { id: "mobilization-2", src: IMAGES.mobilization1, caption: "Community mobilization activities", category: "Outreach", mediaType: "image" },
  { id: "mobilization-3", src: IMAGES.mobilization3, caption: "Community field activities", category: "Outreach", mediaType: "image" },

  // Digital skills and training
  { id: "digital-1", src: IMAGES.digitalSkills, caption: "Digital skills activities", category: "Training", mediaType: "image" },
  { id: "training-1", src: IMAGES.digitalTraining, caption: "Digital skills training", category: "Training", mediaType: "image" },
  { id: "training-2", src: IMAGES.digitalTraining3, caption: "Digital learning session", category: "Training", mediaType: "image" },
  { id: "training-3", src: IMAGES.digitalTraining4, caption: "Digital training activities", category: "Training", mediaType: "image" },
  { id: "training-4", src: IMAGES.digitalTraining5, caption: "Digital training activities", category: "Training", mediaType: "image" },
  { id: "training-5", src: IMAGES.digitalTraining6, caption: "Digital training activities", category: "Training", mediaType: "image" },
  { id: "training-6", src: IMAGES.digitalTraining7, caption: "Digital training activities", category: "Training", mediaType: "image" },
  { id: "training-7", src: IMAGES.digitalTraining8, caption: "Digital training activities", category: "Training", mediaType: "image" },
  { id: "training-8", src: IMAGES.womenGroup, caption: "Group learning and training activities", category: "Training", mediaType: "image" },
  { id: "classroom-1", src: IMAGES.classroom, caption: "Learning and classroom activities", category: "Training", mediaType: "image" },
  { id: "classroom-2", src: IMAGES.classroom2, caption: "Learning and classroom activities", category: "Training", mediaType: "image" },

  // Mothers and children
  { id: "mother-1", src: IMAGES.hero, caption: "Mother and child activities", category: "Photos", mediaType: "image" },
  { id: "mother-2", src: IMAGES.motherChild, caption: "Mother and child", category: "Photos", mediaType: "image" },
  { id: "mother-3", src: IMAGES.motherChild1, caption: "Mother and child activities", category: "Photos", mediaType: "image" },
  { id: "mother-4", src: IMAGES.smileWoman, caption: "Young mothers empowerment", category: "Photos", mediaType: "image" },
  { id: "mother-5", src: IMAGES.mothers1, caption: "Mothers community activities", category: "Photos", mediaType: "image" },
  { id: "mother-6", src: IMAGES.mother2Single, caption: "Mothers community activities", category: "Photos", mediaType: "image" },
  { id: "mother-6b", src: IMAGES.mothers2, caption: "Mothers community activities", category: "Photos", mediaType: "image" },
  { id: "mother-7", src: IMAGES.mothers3, caption: "Mothers community activities", category: "Photos", mediaType: "image" },
  { id: "mother-8", src: IMAGES.mothers4, caption: "Mothers community activities", category: "Photos", mediaType: "image" },
  { id: "mother-9", src: IMAGES.mothers5, caption: "Mothers community activities", category: "Photos", mediaType: "image" },
  { id: "mother-10", src: IMAGES.mothers6, caption: "Mothers community activities", category: "Photos", mediaType: "image" },
  { id: "mother-11", src: IMAGES.mothers7, caption: "Mothers community activities", category: "Photos", mediaType: "image" },
  { id: "mother-12", src: IMAGES.mothers8, caption: "Mothers community activities", category: "Photos", mediaType: "image" },
  { id: "mother-13", src: IMAGES.mother5, caption: "Mother and child community activities", category: "Photos", mediaType: "image" },
  { id: "mother-back", src: IMAGES.motherBack, caption: "Young mothers empowerment", category: "Photos", mediaType: "image" },

  // Maternal and reproductive health
  { id: "health-1", src: IMAGES.baseline, caption: "Community health activities", category: "Photos", mediaType: "image" },
  { id: "health-2", src: IMAGES.baseline1, caption: "Community health activities", category: "Photos", mediaType: "image" },
  { id: "health-3", src: IMAGES.baseline2, caption: "Community health activities", category: "Photos", mediaType: "image" },
  { id: "health-4", src: IMAGES.baseline3, caption: "Community health activities", category: "Photos", mediaType: "image" },
  { id: "health-5", src: IMAGES.baseline4, caption: "Community health activities", category: "Photos", mediaType: "image" },
  { id: "health-6", src: IMAGES.maternalhealth, caption: "Maternal health activities", category: "Outreach", mediaType: "image" },
  { id: "health-7", src: IMAGES.reproductiveHealth, caption: "Reproductive health activities", category: "Outreach", mediaType: "image" },
  { id: "health-8", src: IMAGES.reproductiveHealth2, caption: "Sexual and reproductive health awareness", category: "Outreach", mediaType: "image" },

  // Hospitals and field visits
  { id: "hospital-1", src: IMAGES.hospital, caption: "Health facility activities", category: "Outreach", mediaType: "image" },
  { id: "hospital-2", src: IMAGES.hospital1, caption: "Health facility activities", category: "Outreach", mediaType: "image" },
  { id: "hospital-3", src: IMAGES.hospital2, caption: "Health facility activities", category: "Outreach", mediaType: "image" },
  { id: "hospital-4", src: IMAGES.hospital4, caption: "Health facility activities", category: "Outreach", mediaType: "image" },
  { id: "hospital-5", src: IMAGES.hospital5, caption: "Health facility activities", category: "Outreach", mediaType: "image" },
  { id: "field-visit", src: IMAGES.tour, caption: "Community field visit", category: "Outreach", mediaType: "image" },
  { id: "diapers-2", src: IMAGES.community2, caption: "Maternal support activities", category: "Outreach", mediaType: "image" },

  // Partnerships and support
  { id: "support-1", src: IMAGES.handshake, caption: "Community support activities", category: "Photos", mediaType: "image" },
  { id: "support-2", src: IMAGES.handshake2, caption: "Community support activities", category: "Photos", mediaType: "image" },
  { id: "partnership-1", src: IMAGES.partnership, caption: "Community partnership", category: "Events", mediaType: "image" },
  { id: "partnership-2", src: IMAGES.partnership1, caption: "Community partnership activities", category: "Events", mediaType: "image" },
  { id: "partnership-3", src: IMAGES.partnership3, caption: "Community partnership activities", category: "Events", mediaType: "image" },
  { id: "partnership-4", src: IMAGES.partnership5, caption: "Community partnership activities", category: "Events", mediaType: "image" },
  { id: "partnership-5", src: IMAGES.partnership6, caption: "Community partnership activities", category: "Events", mediaType: "image" },
  { id: "partnership-6", src: IMAGES.partnership7, caption: "Community partnership activities", category: "Events", mediaType: "image" },

  // Campaign and awareness event
  { id: "aids-awareness", src: IMAGES.aidsday, caption: "World AIDS Day awareness", category: "Events", mediaType: "image" },
];

// Album categories are stored on each album and used directly by the gallery.
export const albums = [
  {
    id: "young-mothers",
    title: "Young Mothers Empowerment",
    category: "Photos",
    cover: IMAGES.womenGroup,
  },
  {
    id: "digital-skills",
    title: "Digital Skills Training",
    category: "Training",
    cover: IMAGES.digitalTraining,
  },
  {
    id: "community-outreach",
    title: "Community Outreach",
    category: "Outreach",
    cover: IMAGES.community,
  },
  {
    id: "maternal-health",
    title: "Maternal Health Activities",
    category: "Photos",
    cover: IMAGES.motherChild,
  },
  {
    id: "events-graduation",
    title: "Events & Graduation",
    category: "Events",
    cover: IMAGES.aidsday,
  },
  {
    id: "field-visits",
    title: "Field Visits",
    category: "Outreach",
    cover: IMAGES.tour,
  },
];

export const getAlbumCount = (album: (typeof albums)[number]): number =>
  galleryItems.filter((item) => item.category === album.category).length;

export const team = [
  {
    id: 1,
    name: "Mary Cathline",
    role: "Executive Director & Founder",
    bio: "A passionate advocate for maternal health and adolescent rights with over a decade of community development experience in Homa Bay County.",
    image: IMAGES.Member,
  },
  {
    id: 2,
    name: "Nelson Maingi",
    role: "Programs Manager",
    bio: "Nelson leads MOCHO's programmatic work across health, digital skills and economic empowerment, ensuring quality delivery and impact.",
    image: IMAGES.Member1,
  },
  {
    id: 3,
    name: "Rofella Specioza",
    role: "Community Outreach Coordinator",
    bio: "Rofella builds and maintains relationships with communities, health facilities and schools across Homa Bay County and Nairobi.",
    image: IMAGES.Member3,
  },
];

export const values = [
  { name: "Dignity", desc: "We approach every interaction with deep respect for the humanity and worth of every person we serve." },
  { name: "Compassion", desc: "We listen, understand and respond with empathy to the lived realities of young mothers and adolescent girls." },
  { name: "Empowerment", desc: "We believe every young mother has the capacity to lead her own life forward when given the right support." },
  { name: "Accountability", desc: "We are transparent and responsible stewards of every resource entrusted to us." },
  { name: "Inclusion", desc: "No girl or young mother is left behind we actively reach the most underserved and vulnerable." },
  { name: "Community", desc: "We are rooted in the communities we serve and led by their voices, needs and strengths." },
  { name: "Integrity", desc: "We uphold honesty, ethical practice and safeguarding in all we do." },
];

// export const donationAmounts = [
//   { amount: 500, label: "KES 500", impact: "Covers menstrual hygiene supplies for one girl for three months" },
//   { amount: 1000, label: "KES 1,000", impact: "Supports one counselling session for a young mother" },
//   { amount: 2500, label: "KES 2,500", impact: "Sponsors one young mother's digital skills module" },
//   { amount: 5000, label: "KES 5,000", impact: "Provides a full month of psychosocial support for one mother" },
//   { amount: 10000, label: "KES 10,000", impact: "Funds community outreach reaching up to 30 adolescent girls" },
// ];
