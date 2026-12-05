export const official = 'https://srvedu.ac.in'
export const admissions = 'https://admissions.srvedu.ac.in/'
export const primaryPhone = '+91 93800 06900'
export const primaryCall = 'tel:+919380006900'
export const maps = 'https://goo.gl/maps/vwvTXPUQNPNtGMAz5'

export const institutions = [
  {
    id: 'arts',
    short: 'Arts & Science',
    title: 'SRV College of Arts and Science',
    page: '/arts-and-science',
    image: 'https://srvedu.ac.in/images/srv-institution.webp',
    fallback: '/images/trust.webp',
    alt: 'SRV institutional building',
    established: '2020',
    affiliation: 'Affiliated to Madurai Kamaraj University, Madurai.',
    programmes: [
      { label: 'Undergraduate', courses: ['B.A. Tamil', 'B.A. English', 'B.A. Economics (Tamil Medium)', 'B.Com', 'B.Com (CA)', 'BBA', 'BCA', 'B.Sc. Computer Science', 'B.Sc. Physical Education', 'B.Sc. Hotel Management and Catering Science', 'B.Sc. Data Science'] },
      { label: 'Postgraduate', courses: ['M.Com', 'M.Com (CA)', 'M.A. Economics (Tamil Medium)', 'MBA'] },
      { label: 'Diploma', courses: ['PG Diploma in Sanitary Inspector'] },
    ],
  },
  {
    id: 'education',
    short: 'Education (B.Ed.)',
    title: 'SRV College of Education',
    page: '/bachelor-of-education',
    image: '/images/trust.webp',
    alt: 'SRV education campus in Sivakasi',
    established: '2009',
    affiliation: 'Approved by NCTE, New Delhi. Affiliated to Tamil Nadu Teachers Education University, Chennai.',
    programmes: [
      { label: 'B.Ed. subject options', courses: ['Tamil', 'English', 'Mathematics', 'Biological Science', 'Physical Science', 'History', 'Commerce', 'Economics', 'Computer Science'] },
    ],
  },
  {
    id: 'hospitality',
    short: 'Hotel Management',
    title: 'SRV Institute of Hotel Management and Culinary Arts',
    page: '/hotel-management',
    image: 'https://srvedu.ac.in/images/srv-hotel-view.webp',
    fallback: '/images/campus.webp',
    alt: 'Hospitality and culinary arts at SRV',
    established: '2018',
    affiliation: 'Approved by Alagappa University, Karaikudi.',
    programmes: [
      { label: 'Degrees', courses: ['MBA Hotel Management and Catering Science', 'B.Sc. Catering and Hotel Administration'] },
      { label: 'Diploma', courses: ['Diploma in Catering and Hotel Administration'] },
      { label: 'Craft certificates', courses: ['Food Production', 'Bakery and Confectionary', 'Food & Beverage Service', 'House Keeping', 'Front Office Operations'] },
    ],
  },
] as const

export const leaders = [
  { name: 'V. Veeranan', role: 'Chairman and Secretary', qualification: 'M.Sc., M.Ed.', image: '/images/veeranan.webp' },
  { name: 'Dr. P. Selvarathi', role: 'President', qualification: 'M.Sc., B.Ed., M.Phil., Ph.D. · Former Dean, Bharathiar University', image: '/images/selvarathi.webp' },
]


