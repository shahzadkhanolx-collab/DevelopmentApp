
import { Student, Faculty, Staff, Department, StudentStatus } from './types';

const names = [
  "Ahmed Khan", "Sara Malik", "Zainab Ali", "Usman Sheikh", "Hina Yousuf", 
  "Bilal Qureshi", "Ayesha Siddiqua", "Hamza Farooq", "Fatima Batool", "Omar Lodhi",
  "Nida Jameel", "Mustafa Rizvi", "Mariam Nawaz", "Daniyal Aziz", "Zoya Hussain",
  "Faizan Ahmed", "Sobia Naz", "Waqas Mahmood", "Mehwish Hayat", "Ibrahim Shah",
  "Kiran Baluch", "Sajjida Shah", "Shaiza Khan", "Khursheed Jabeen", "Zehmarad Afzal",
  "Asma Farzand", "Sadia Butt", "Sharmeen Khan", "Mahewish Khan", "Mariam Butt",
  "Javed Iqbal", "Tariq Aziz", "Bushra Ansari", "Fawad Khan", "Mahira Khan",
  "Sanam Saeed", "Hamza Ali", "Maya Ali", "Sajal Aly", "Ahad Raza", "Kubra Khan"
];

const departments = Object.values(Department);
const studentStatuses = Object.values(StudentStatus);
const facultyRanks: Faculty['rank'][] = ['Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer'];
const staffShifts: Staff['shift'][] = ['Morning', 'Evening', 'Night'];
const staffTiers: Staff['salaryTier'][] = ['A', 'B', 'C', 'D'];
const staffRoles = ['Administrator', 'Lab Technician', 'Security Head', 'Financial Clerk', 'IT Support', 'Coordinator', 'Librarian', 'Receptionist', 'HR Manager'];

/**
 * Exhaustive data generation strategy:
 * We iterate through every Department and every Year to guarantee that 
 * 'Computer Science 2023' (and every other combination) always has data.
 */

export const generateStudentData = (): Student[] => {
  const students: Student[] = [];
  const startYear = 2020;
  const endYear = 2024;
  let idCounter = 2000;

  // For each department and each year, create multiple students
  departments.forEach((dept) => {
    for (let year = startYear; year <= endYear; year++) {
      // Create at least 10 students per combination to ensure all statuses (4) are covered
      for (let i = 0; i < 10; i++) {
        const index = idCounter - 2000;
        students.push({
          id: `STD-${idCounter++}`,
          name: names[index % names.length] + (index >= names.length ? ` ${Math.floor(index / names.length)}` : ""),
          department: dept,
          batch: year,
          semester: (index % 8) + 1,
          gpa: parseFloat((Math.random() * (4.0 - 1.0) + 1.0).toFixed(2)),
          creditsCompleted: Math.floor(Math.random() * 140),
          attendance: Math.floor(Math.random() * (100 - 30) + 30),
          projects: Math.floor(Math.random() * 15),
          status: studentStatuses[index % studentStatuses.length], // Cycle: Active, Graduated, Probation, Suspended
        });
      }
    }
  });

  return students;
};

export const generateFacultyData = (): Faculty[] => {
  const faculty: Faculty[] = [];
  const startYear = 2010;
  const endYear = 2024;
  let idCounter = 3000;

  departments.forEach((dept) => {
    for (let year = startYear; year <= endYear; year++) {
      // Create 4 faculty members per Department/Year pair
      for (let i = 0; i < 4; i++) {
        const index = idCounter - 3000;
        faculty.push({
          id: `FAC-${idCounter++}`,
          name: "Dr. " + names[(index + 7) % names.length] + (index >= names.length ? ` ${Math.floor(index / names.length)}` : ""),
          department: dept,
          rank: facultyRanks[index % facultyRanks.length], // Cycle through all ranks
          publications: Math.floor(Math.random() * 150),
          coursesTaught: Math.floor(Math.random() * 20) + 1,
          rating: parseFloat((Math.random() * (5.0 - 1.0) + 1.0).toFixed(1)),
          joinedYear: year,
        });
      }
    }
  });

  return faculty;
};

export const generateStaffData = (): Staff[] => {
  const staff: Staff[] = [];
  const startYear = 2010;
  const endYear = 2024;
  let idCounter = 4000;

  departments.forEach((dept) => {
    for (let year = startYear; year <= endYear; year++) {
      // Create 4 staff members per Department/Year pair
      for (let i = 0; i < 4; i++) {
        const index = idCounter - 4000;
        staff.push({
          id: `STF-${idCounter++}`,
          name: names[(index + 13) % names.length] + (index >= names.length ? ` ${Math.floor(index / names.length)}` : ""),
          department: dept,
          jobRole: staffRoles[index % staffRoles.length],
          shift: staffShifts[index % staffShifts.length], // Cycle through shifts
          hiredYear: year,
          yearsOfService: Math.max(0, 2025 - year),
          performanceRating: parseFloat((Math.random() * (5.0 - 1.0) + 1.0).toFixed(1)),
          salaryTier: staffTiers[index % staffTiers.length], // Cycle through tiers
        });
      }
    }
  });

  return staff;
};
