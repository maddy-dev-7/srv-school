// All institutional content below is taken from the official website
// http://www.srvedu.in/ (Sri Raam Vidyalaya Public School, Mettur Dam).
// Photographs in /public/img are the school's own, from the same website.

export const site = 'http://www.srvedu.in'

export const school = {
  name: 'Sri Raam Vidyalaya Public School',
  short: 'Sri Raam Vidyalaya',
  board: 'CBSE',
  affiliation: '1931310',
  established: '2014–15',
  trust: 'Sri Raam Trust',
  tagline: 'Better Education For Better World',
  motto: 'The prime motto of education is to steer a child towards self-reliance, and to bestow the child with an open mind.',
  address: ['Sri Raam Nagar, Pottaneri (Po)', 'Mettur Dam (Tk), Salem (Dt) – 636453', 'Tamil Nadu, India'],
  phones: [
    { label: '04298 – 299077', href: 'tel:+914298299077' },
    { label: '+91 93618 82157', href: 'tel:+919361882157' },
  ],
  email: 'sriraamcbse@gmail.com',
  hours: 'Office hours: 9:30 am – 5:30 pm',
  whatsapp: 'https://wa.me/919361882157',
  facebook: 'https://m.facebook.com/story.php?story_fbid=pfbid0MfYW7YJK9HoYqU8zWyKqYeJqW1pdHa4tVuC8ZrAdGXyXrLZDLMydTtHASDvskTmHl&id=100086429569538',
  maps: 'https://www.google.com/maps/search/?api=1&query=Sri+Raam+Vidyalaya+Public+School+Pottaneri+Mettur',
  mapsEmbed: 'https://www.google.com/maps?q=Sri+Raam+Vidyalaya+Public+School,+Pottaneri,+Mettur&output=embed',
}

export const facts = [
  { value: '2014', label: 'Founded under the Sri Raam Trust' },
  { value: '541', label: 'Students enrolled, 2026–27' },
  { value: '3', unit: 'acres', label: 'Green campus away from city noise' },
  { value: '35+', label: 'Teaching staff' },
]

export const img = (name: string) => `/img/${name}.webp`
export const imgSet = (name: string, large: number) => `/img/${name}-sm.webp 800w, /img/${name}.webp ${large}w`

/* ---------- Section 04 — school stages ---------- */
export const stages = [
  {
    id: 'kindergarten',
    index: '01',
    title: 'Kindergarten',
    span: 'Pre-KG · LKG · UKG — ages 3 to 5',
    summary: 'The warmth and security of home, with ample space for young learners to grow with confidence and express themselves.',
    points: ['Jolly Phonics for language and literacy', 'Full-fledged Montessori room', 'Play-way method for cognitive development', 'Exclusive play area for young children'],
    image: 'kg-main',
    alt: 'Kindergarten children of Sri Raam Vidyalaya in uniform',
    link: `${site}/kindergarten.php`,
  },
  {
    id: 'primary',
    index: '02',
    title: 'Primary',
    span: 'Grades I – V',
    summary: 'Creative, innovative teaching makes classroom learning joyful and productive, with concept-based learning in place of rote memory.',
    points: ['Continuous and comprehensive assessment', 'Team work and peer learning', 'Concept papers and remedial support each semester'],
    image: 'primary-main',
    alt: 'Primary students with their teacher at Sri Raam Vidyalaya',
    link: `${site}/primary.php`,
  },
  {
    id: 'secondary',
    index: '03',
    title: 'Middle & Secondary',
    span: 'Grades VI – X',
    summary: 'Participatory classrooms using 21st-century pedagogy prepare students to become confident, self-directed learners ready for informed career choices.',
    points: ['Interdisciplinary class and school projects', 'Flipped-classroom techniques', 'Career guidance programme with experts'],
    image: 'secondary-group',
    alt: 'Middle and secondary students on the Sri Raam Vidyalaya campus',
    link: `${site}/secondary.php`,
  },
] as const

/* ---------- Section 06 — learning explorer ---------- */
export type Category = 'kindergarten' | 'primary' | 'secondary' | 'activities'
export const categoryLabels: Record<Category, string> = {
  kindergarten: 'Kindergarten',
  primary: 'Primary',
  secondary: 'Middle & Secondary',
  activities: 'Clubs & Activities',
}

export type Programme = { title: string; meta: string; text: string; category: Category; link: string }
const ages = `${site}/cbse-age-limit.php`
export const programmes: Programme[] = [
  { title: 'Pre-KG (Pre-Nursery)', meta: 'Ages 2–3', text: 'A gentle first step into school through stories, music and play.', category: 'kindergarten', link: `${site}/kindergarten.php` },
  { title: 'LKG (Nursery)', meta: 'Ages 3–4', text: 'Speaking and listening, picture talks, puppetry, art and music.', category: 'kindergarten', link: `${site}/kindergarten.php` },
  { title: 'UKG (KG)', meta: 'Ages 4–5', text: 'Jolly Phonics, Montessori activities and group play for social growth.', category: 'kindergarten', link: `${site}/kindergarten.php` },
  { title: 'Grades I – II', meta: 'Ages 5–7 · Primary', text: 'A careful transition from KG with joyful, activity-filled classrooms.', category: 'primary', link: `${site}/primary.php` },
  { title: 'Grades III – V', meta: 'Ages 7–10 · Primary', text: 'Concept-based learning that builds strong fundamentals for life.', category: 'primary', link: `${site}/primary.php` },
  { title: 'Grades VI – VIII', meta: 'Ages 10–13 · Middle school', text: 'NCERT curriculum, interdisciplinary projects and activity-based learning.', category: 'secondary', link: `${site}/secondary.php` },
  { title: 'Grades IX – X', meta: 'Ages 13–15 · Secondary', text: 'Focused preparation for CBSE board examinations with diagnostic concept papers.', category: 'secondary', link: `${site}/secondary.php` },
  { title: 'Grade XI', meta: 'Ages 15–16 · Senior secondary', text: 'Senior secondary learning with career guidance to shape informed choices.', category: 'secondary', link: `${site}/senior-secondary.php` },
  { title: 'Club Activities', meta: 'Farmers · Cookery · Literary · Eco', text: 'Students join the club of their interest to hone their skills.', category: 'activities', link: `${site}/club-activities.php` },
  { title: 'Sports & Martial Arts', meta: 'Yoga · Skating · Taekwondo · Karate · Silambam', text: 'Competitions within and between four house teams, plus district-level events.', category: 'activities', link: `${site}/extra-curricular-activities.php` },
  { title: 'Olympiads', meta: 'IMO · IEO · NSO · IGKO', text: 'National and international Olympiads that nurture reasoning and curiosity.', category: 'activities', link: `${site}/olympiads.php` },
  { title: 'Arts, Dance & Chess', meta: 'Dance · Chess · Soft Tennis · Archery', text: 'Creative and strategic pursuits that build confidence beyond the classroom.', category: 'activities', link: `${site}/co-curricular-activities.php` },
]
export const ageLink = ages

/* ---------- Section 05 — why choose ---------- */
export const reasons = [
  { icon: 'GraduationCap', title: 'Experienced Educators', text: 'Qualified teachers led by a principal with 20 years of experience, guided by Bloom’s Taxonomy and NEP 2020.' },
  { icon: 'Lightbulb', title: 'Concept-Based Learning', text: 'Deep understanding over rote memory, with concept papers and remedial support each semester.' },
  { icon: 'FlaskConical', title: 'Activity-Based Learning', text: 'Science, maths and computer labs connect lessons with real-world, practical problems.' },
  { icon: 'Users', title: 'Holistic Growth', text: 'Equal emphasis on academics, co-curricular activities and skill development.' },
  { icon: 'HeartHandshake', title: 'Values at the Core', text: 'Teamwork, empathy, honesty and hard work — alongside respect for every child.' },
  { icon: 'Bus', title: 'Safe Transport', text: 'A fleet of buses with GPRS tracking and trained drivers and assistants.' },
] as const

/* ---------- Section 07 — leadership ---------- */
export const leaders = {
  chairman: {
    role: 'Chairman',
    image: 'chairman',
    message: [
      'SRV made a modest beginning in 2014 at Pottaneri. In the early days we faced many challenges, but this has not dampened our spirit and enthusiasm. We firmly believe that in the middle of difficulty lies opportunity.',
      'We at SRV Public School comprehensively address all the requirements of the students and prepare them to face challenges ahead.',
    ],
    link: `${site}/chairman.php`,
  },
  principal: {
    name: 'Dr. Rema Gineesh',
    role: 'Principal',
    qualification: 'M.Sc., B.Ed., Ph.D. · 20 years in education',
    image: 'principal',
    quote: 'Where a Team Works, Dream Works.',
    message: 'Our prime objective is to provide a platform for every child to discover their inner potential — value-based education synergised with modern teaching and learning, to create successful global citizens.',
    link: `${site}/principal.php`,
  },
}

/* ---------- Section 08 — vision & mission ---------- */
export const vision = 'To provide a challenging and inspiring environment to every child, enabling them to reach their full potential; to value each child as an individual and respect diversity in thought, word and action.'
export const mission = 'To emerge as a premier urban school which equips all students with requisite social, academic and life skills to ensure lifelong success.'
export const values = ['Teamwork', 'Empathy', 'Honesty', 'Hard work']
export const indianValues = ['Secularism', 'Tolerance', 'Equal opportunity to all', 'Respect towards elders']

/* ---------- Section 10 — facilities ---------- */
export const facilities = [
  { title: 'Classrooms', text: 'Smart classrooms and A/C, digitally equipped classrooms that are well-lit and airy.', images: ['fac-classroom', 'fac-classroom-2', 'fac-av'], link: `${site}/classroom.php` },
  { title: 'Science Lab', text: 'A well-equipped science laboratory for hands-on experiments and enquiry.', images: ['fac-science', 'fac-science-2', 'fac-science-3'], link: `${site}/sciencelab.php` },
  { title: 'IT Lab', text: 'A modern computer laboratory that builds digital confidence from an early age.', images: ['fac-it', 'fac-it-2', 'fac-it-3'], link: `${site}/itlab.php` },
  { title: 'Maths Lab', text: 'A dedicated space where mathematical ideas become visible and tangible.', images: ['fac-maths', 'fac-maths-2'], link: `${site}/mathslab.php` },
  { title: 'Library', text: 'A well-stocked library with reference books, e-books and AV resources for students and staff.', images: ['fac-library', 'fac-library-2'], link: `${site}/library.php` },
  { title: 'Activity Hall', text: 'Space for art and craft, dance, music, drama and yoga, with resources for young learners.', images: ['fac-activity', 'fac-activity-2', 'fac-activity-3'], link: `${site}/activity-hall.php` },
] as const

/* ---------- Section 11 — recognition & disclosures ---------- */
const pdf = (f: string) => `${site}/pdf/${encodeURIComponent(f)}`
export const disclosures = [
  { title: 'School recognition 2024', href: pdf('reg.pdf') },
  { title: 'Fire safety certificate', href: pdf('Fire_NOC.pdf') },
  { title: 'Building safety', href: pdf('Form_ABC_E.pdf') },
  { title: 'DEO certificate', href: pdf('DEO-certificate.pdf') },
  { title: 'Water & health certificate', href: pdf('Sanitary_Certificate.pdf') },
  { title: 'Trust deed', href: pdf('TRUST-DEED.pdf') },
  { title: 'Fee details', href: pdf('SCHOOL-FEES-2024.pdf') },
  { title: 'Last three years’ results', href: pdf('Last_Three_Year_Results.pdf') },
]
export const mandatoryPage = `${site}/mandatory.php`

/* ---------- Section 14 — news & events ---------- */
export const news = [
  {
    featured: true,
    tag: 'Recognition',
    date: 'November 2024',
    title: 'Best Principal Award at the FAP State Awards 2024',
    text: 'Principal Dr. Rema Gineesh received The Best Principal Award at the FAP State Awards 2024, Tamil Nadu, in recognition of innovative administrative strategies.',
    image: 'event-award',
    alt: 'FAP State Awards 2024 stage with the Sri Raam Vidyalaya principal',
  },
  { tag: 'Sports', date: 'October 2024', title: 'Chess Tournament 2024–25', text: 'Congratulations to our chess team on their achievement at the Salem Sahodaya School Complex tournament.', image: 'other-chess', alt: 'Chess tournament 2024–25 achievers with teachers' },
  { tag: 'Sports', date: '2024–25', title: 'National Level Taekwondo Championship', text: 'Narendran S of Grade 8 represented the school at the National Level Taekwondo Championship.', image: 'sports-grade8', alt: 'Narendran S, Grade 8, at the national taekwondo championship' },
  { tag: 'Arts', date: '5 August 2024', title: 'ESA Art Competition 2024–25', text: 'Our young artists took part in the ESA Art Competition hosted at Adharsh Vidhyalaya Public School, Anthiyur.', image: 'event-art', alt: 'Students at the ESA Art Competition 2024–25' },
]

export const calendarPdf = `${site}/pdf/ACADEMIC-CALENDAR-2026-27.pdf`
// Academic Calendar 2026–27 (from srvedu.in/academic-calendar.php)
export const calendar: { date: string; end?: string; title: string; kind: 'Exam' | 'Holiday' | 'Event' }[] = [
  { date: '2026-06-03', title: 'School reopens', kind: 'Event' },
  { date: '2026-06-29', title: 'Student Council election', kind: 'Event' },
  { date: '2026-07-06', title: 'Investiture ceremony', kind: 'Event' },
  { date: '2026-07-20', title: 'PT-1 exams (KG – Grade IX)', kind: 'Exam' },
  { date: '2026-08-01', title: 'Parent–teacher meeting', kind: 'Event' },
  { date: '2026-08-15', title: 'Independence Day', kind: 'Event' },
  { date: '2026-09-05', title: 'Teachers’ Day celebration', kind: 'Event' },
  { date: '2026-09-15', title: 'PT-2 exams (KG – Grade IX)', kind: 'Exam' },
  { date: '2026-10-02', title: 'Gandhi Jayanthi', kind: 'Holiday' },
  { date: '2026-10-22', title: 'Term 1 exams (KG – Grade IX)', kind: 'Exam' },
  { date: '2026-11-08', title: 'Diwali celebration & holiday', kind: 'Holiday' },
  { date: '2026-11-14', title: 'PTM & Children’s Day', kind: 'Event' },
  { date: '2026-11-26', title: 'Indian Constitution Day', kind: 'Event' },
  { date: '2026-12-14', title: 'PT-3 exams (KG – Grade IX)', kind: 'Exam' },
  { date: '2026-12-25', title: 'Christmas holiday', kind: 'Holiday' },
  { date: '2027-01-09', title: 'Parent–teacher meeting', kind: 'Event' },
  { date: '2027-01-15', end: '2027-01-16', title: 'Pongal holidays', kind: 'Holiday' },
  { date: '2027-01-26', title: 'Republic Day celebration', kind: 'Event' },
  { date: '2027-02-08', title: 'PT-4 exams (KG – Grade IX)', kind: 'Exam' },
  { date: '2027-02-20', title: 'Parent–teacher meeting', kind: 'Event' },
  { date: '2027-03-08', title: 'Annual examination (KG – Grade IX)', kind: 'Exam' },
]

/* ---------- Sections 09 & 15 — campus life and gallery ---------- */
export type GalleryCategory = 'Campus' | 'Celebrations' | 'Sports' | 'Tours' | 'Mud Day' | 'Red & Yellow Day' | 'Events'
export type Photo = { src: string; alt: string; category: GalleryCategory; w: number; h: number }
export const gallery: Photo[] = [
  { src: 'hero-assembly', alt: 'Aerial view of the campus with the school bus fleet and assembled students', category: 'Campus', w: 2400, h: 1600 },
  { src: 'campus-front', alt: 'Front elevation of the Sri Raam Vidyalaya Public School building', category: 'Campus', w: 1349, h: 430 },
  { src: 'campus-gate', alt: 'Entrance arch of the Sri Raam Vidyalaya campus', category: 'Campus', w: 1349, h: 430 },
  { src: 'sports-ground', alt: 'Students gathered in the school courtyard', category: 'Campus', w: 1800, h: 1200 },
  { src: 'celebrate-main', alt: 'Balloon decorations for a school celebration', category: 'Celebrations', w: 1600, h: 1200 },
  { src: 'celebrate-stage', alt: 'Students in a line at a school celebration', category: 'Celebrations', w: 1600, h: 1200 },
  { src: 'celebrate-xmas', alt: 'Christmas decorations on campus', category: 'Celebrations', w: 1200, h: 1600 },
  { src: 'celebrate-team', alt: 'Students and a teacher at a celebration', category: 'Celebrations', w: 1600, h: 1200 },
  { src: 'sports-prize', alt: 'Prize distribution on stage', category: 'Sports', w: 1800, h: 1200 },
  { src: 'sports-prize-2', alt: 'Students receiving prizes from guests', category: 'Sports', w: 1800, h: 1200 },
  { src: 'sports-medal', alt: 'Medal winners with their coaches', category: 'Sports', w: 1000, h: 2214 },
  { src: 'tour-group', alt: 'Students on a school tour', category: 'Tours', w: 1800, h: 1350 },
  { src: 'tour-temple', alt: 'Students visiting a temple on a school trip', category: 'Tours', w: 1800, h: 1350 },
  { src: 'tour-lunch', alt: 'Students sharing a meal during a tour', category: 'Tours', w: 1800, h: 1350 },
  { src: 'tour-selfie', alt: 'Students and a teacher on a school tour', category: 'Tours', w: 1800, h: 1350 },
  { src: 'mud-play', alt: 'Children playing on Mud Day', category: 'Mud Day', w: 1599, h: 899 },
  { src: 'mud-garden', alt: 'Kindergarten children gardening on Mud Day', category: 'Mud Day', w: 1280, h: 960 },
  { src: 'mud-fun', alt: 'Children enjoying Mud Day outdoor play', category: 'Mud Day', w: 1280, h: 720 },
  { src: 'red-day', alt: 'Kindergarten children dressed in red for Red Day', category: 'Red & Yellow Day', w: 1280, h: 963 },
  { src: 'red-balloons', alt: 'Children with red balloons', category: 'Red & Yellow Day', w: 1280, h: 963 },
  { src: 'yellow-day', alt: 'Kindergarten children dressed in yellow for Yellow Day', category: 'Red & Yellow Day', w: 1280, h: 963 },
  { src: 'event-stage', alt: 'Students performing on stage', category: 'Events', w: 1280, h: 720 },
  { src: 'event-audience', alt: 'Students seated at a school event', category: 'Events', w: 1280, h: 720 },
  { src: 'event-guests', alt: 'Guests and teachers at a school event', category: 'Events', w: 1280, h: 720 },
  { src: 'other-achievers', alt: 'Student achievers with teachers and guests', category: 'Events', w: 1504, h: 947 },
  { src: 'other-stage', alt: 'Students at a themed event', category: 'Events', w: 1600, h: 900 },
]
