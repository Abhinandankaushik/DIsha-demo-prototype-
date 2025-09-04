
export enum Stream {
  Arts = 'Arts',
  Science = 'Science',
  Commerce = 'Commerce',
  Vocational = 'Vocational',
}

export interface College {
  id: number;
  name: string;
  district_id: number;
  lat: number;
  lon: number;
  distance: number;
  facilities: {
    hostel: boolean;
    girls_hostel: boolean;
    lab: boolean;
    library: boolean;
    internet: boolean;
  };
  programs: Program[];
  cutoffs: { [key: string]: { [key: string]: number } };
  imageUrl: string;
}

export interface Program {
  course_id: number;
  name: string;
  seats: number;
  medium?: string;
  fees?: { annual: number };
}

export interface Course {
  id: number;
  name: string;
  stream: Stream;
  overview: string;
  duration: string;
  eligibility: string[];
}

export interface Career {
  id: number;
  name: string;
  overview: string;
  salaryRange: string;
}

export enum EventType {
  Admission = 'admission',
  Scholarship = 'scholarship',
  Exam = 'exam',
  Counseling = 'counseling',
}

export interface TimelineEvent {
  id: number;
  type: EventType;
  title: string;
  start_date: string;
  end_date: string;
  link: string;
}

export enum LibraryItemType {
  Ebook = 'ebook',
  Video = 'video',
  PDF = 'pdf',
  PYQ = 'pyq'
}

export interface LibraryItem {
  id: number;
  type: LibraryItemType;
  title: string;
  source: string;
  link: string;
  size_bytes?: number;
}

export interface QuizQuestion {
  id: number;
  text: string;
}
