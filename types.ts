
export enum Department {
  CS = 'Computer Science',
  EE = 'Electrical Engineering',
  BA = 'Business Administration',
  MED = 'Medicine',
  ART = 'Arts & Humanities',
  LAW = 'Law'
}

export enum StudentStatus {
  ACTIVE = 'Active',
  GRADUATED = 'Graduated',
  PROBATION = 'Probation',
  SUSPENDED = 'Suspended'
}

export enum UserRole {
  STUDENT = 'Student',
  FACULTY = 'Faculty',
  STAFF = 'Staff'
}

export interface Student {
  id: string;
  name: string;
  department: Department;
  batch: number;
  semester: number;
  gpa: number;
  creditsCompleted: number;
  attendance: number;
  projects: number;
  status: StudentStatus;
}

export interface Faculty {
  id: string;
  name: string;
  department: Department;
  rank: 'Professor' | 'Associate Professor' | 'Assistant Professor' | 'Lecturer';
  publications: number;
  coursesTaught: number;
  rating: number;
  joinedYear: number;
}

export interface Staff {
  id: string;
  name: string;
  department: Department;
  jobRole: string;
  shift: 'Morning' | 'Evening' | 'Night';
  yearsOfService: number;
  hiredYear: number;
  performanceRating: number;
  salaryTier: 'A' | 'B' | 'C' | 'D';
}

export interface QueryFilters {
  department: string;
  batch: string; 
  minScore: number; 
  maxScore: number; 
  status: string[]; 
  // Faculty Specific
  ranks: string[];
  minPubs: number;
  maxPubs: number;
  minCourses: number;
  // Staff Specific
  shifts: string[];
  salaryTiers: string[];
  minService: number;
  maxService: number;
  viewFormat: 'overall' | 'detailed';
}
