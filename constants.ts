
import { College, Course, Career, TimelineEvent, LibraryItem, QuizQuestion, Stream, EventType, LibraryItemType } from './types';

export const MOCK_COLLEGES: College[] = [
  {
    id: 1021,
    name: "Govt Degree College Bilaspur",
    district_id: 231,
    lat: 22.09,
    lon: 82.15,
    distance: 12,
    facilities: { hostel: true, girls_hostel: true, lab: true, library: true, internet: true },
    programs: [
      { course_id: 301, name: "B.Sc Mathematics", seats: 60, medium: "Hindi/English", fees: { annual: 4500 } },
      { course_id: 402, name: "B.Com", seats: 90, medium: "Hindi/English", fees: { annual: 3800 } },
      { course_id: 201, name: "B.A. History", seats: 120, medium: "Hindi", fees: { annual: 3500 } },
    ],
    cutoffs: { "2023": { "BSc": 68, "BCom": 62, "BA": 55 } },
    imageUrl: "https://picsum.photos/seed/college1/600/400"
  },
  {
    id: 1022,
    name: "Raipur Institute of Technology",
    district_id: 232,
    lat: 21.25,
    lon: 81.62,
    distance: 45,
    facilities: { hostel: true, girls_hostel: false, lab: true, library: true, internet: true },
    programs: [
      { course_id: 305, name: "B.Tech Computer Science", seats: 120, medium: "English", fees: { annual: 85000 } },
      { course_id: 306, name: "B.Tech Mechanical", seats: 60, medium: "English", fees: { annual: 80000 } }
    ],
    cutoffs: { "2023": { "B.Tech CS": 85, "B.Tech Mech": 75 } },
    imageUrl: "https://picsum.photos/seed/college2/600/400"
  },
  {
    id: 1023,
    name: "Kalinga University",
    district_id: 232,
    lat: 21.26,
    lon: 81.63,
    distance: 48,
    facilities: { hostel: true, girls_hostel: true, lab: true, library: true, internet: true },
    programs: [
      { course_id: 501, name: "BBA", seats: 100, medium: "English", fees: { annual: 60000 } },
      { course_id: 502, name: "BCA", seats: 100, medium: "English", fees: { annual: 55000 } }
    ],
    cutoffs: { "2023": { "BBA": 70, "BCA": 65 } },
    imageUrl: "https://picsum.photos/seed/college3/600/400"
  }
];

export const MOCK_COURSES: Course[] = [
  { id: 301, name: "B.Sc (Mathematics)", stream: Stream.Science, overview: "Bachelor of Science in Mathematics focuses on mathematical principles and applications.", duration: "3 Years", eligibility: ["10+2 with PCM", "Min 50% aggregate"] },
  { id: 402, name: "B.Com", stream: Stream.Commerce, overview: "Bachelor of Commerce provides a strong foundation in commerce and business subjects.", duration: "3 Years", eligibility: ["10+2 with Commerce", "Min 45% aggregate"] },
  { id: 201, name: "B.A. (History)", stream: Stream.Arts, overview: "Bachelor of Arts in History covers the study of past events.", duration: "3 Years", eligibility: ["10+2 in any stream"] },
  { id: 601, name: "Diploma in ITI", stream: Stream.Vocational, overview: "Industrial Training Institute diploma for various technical trades.", duration: "2 Years", eligibility: ["10th Pass"] }
];

export const MOCK_CAREERS: Career[] = [
    { id: 1, name: "Data Analyst", overview: "Analyzes data to help companies make better business decisions.", salaryRange: "₹4-8 LPA" },
    { id: 2, name: "Accountant", overview: "Maintains and compiles financial records for companies or individuals.", salaryRange: "₹3-6 LPA" },
    { id: 3, name: "Historian/Archivist", overview: "Studies and preserves historical records and artifacts.", salaryRange: "₹3-7 LPA" },
    { id: 4, name: "Electrician", overview: "Installs, maintains, and repairs electrical wiring and equipment.", salaryRange: "₹2-5 LPA" }
];

export const MOCK_TIMELINE_EVENTS: TimelineEvent[] = [
  { id: 9003, type: EventType.Admission, title: "State UG Centralized Admission Round 1", start_date: "2025-06-10", end_date: "2025-06-18", link: "#" },
  { id: 9004, type: EventType.Scholarship, title: "National Merit Scholarship Application", start_date: "2025-07-01", end_date: "2025-08-31", link: "#" },
  { id: 9005, type: EventType.Exam, title: "State Engineering Entrance Exam (SEEE)", start_date: "2025-05-15", end_date: "2025-05-15", link: "#" },
  { id: 9006, type: EventType.Counseling, title: "SEEE 2025 Round 2 Counseling", start_date: "2025-07-20", end_date: "2025-07-25", link: "#" }
];

export const MOCK_LIBRARY_ITEMS: LibraryItem[] = [
    { id: 1, type: LibraryItemType.Ebook, title: "NCERT Physics Class 12 Part 1", source: "NCERT", link: "#", size_bytes: 15 * 1024 * 1024 },
    { id: 2, type: LibraryItemType.PYQ, title: "SEEE 2023 Question Paper with Solutions", source: "State Exam Board", link: "#", size_bytes: 5 * 1024 * 1024 },
    { id: 3, type: LibraryItemType.PDF, title: "Career Paths after 12th Commerce", source: "Govt. Career Portal", link: "#", size_bytes: 2 * 1024 * 1024 },
    { id: 4, type: LibraryItemType.Video, title: "How to prepare for college admissions", source: "YouTube - EdChannel", link: "#" },
];

export const MOCK_QUIZ_QUESTIONS: QuizQuestion[] = [
    { id: 1, text: "I enjoy solving logical puzzles." },
    { id: 2, text: "I am interested in how businesses work." },
    { id: 3, text: "I like reading about historical events." },
    { id: 4, text: "I prefer hands-on activities over reading books." },
    { id: 5, text: "I am good at mathematics and calculations." },
    { id: 6, text: "I enjoy creative writing and expressing my ideas." },
    { id: 7, text: "I'm fascinated by scientific discoveries." },
    { id: 8, text: "I like to understand financial markets and investments." },
    { id: 9, text: "Working with tools and machinery interests me." },
    { id: 10, text: "I am drawn to art, music, and literature." }
];
