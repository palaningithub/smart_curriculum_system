export interface Student {
  id: string;
  name: string;
  email: string;
  grade: string;
  rollNumber: string;
  dateOfBirth: string;
  contactNumber: string;
  address: string;
  createdAt: string;
}

export interface AcademicScore {
  subjectPerformance: number; // 0-50
  participation: number; // 0-20
  achievements: number; // 0-15
  discipline: number; // 0-10
  innovation: number; // 0-5
}

export interface SportsScore {
  skillsLevel: number; // 0-30
  participation: number; // 0-25
  achievements: number; // 0-25
  teamwork: number; // 0-10
  fitness: number; // 0-10
}

export interface ExtracurricularScore {
  participation: number; // 0-30
  skillLevel: number; // 0-25
  achievements: number; // 0-25
  creativity: number; // 0-10
  teamwork: number; // 0-10
}

export interface StudentEvaluation {
  studentId: string;
  academics: AcademicScore;
  sports: SportsScore;
  extracurricular: ExtracurricularScore;
  totalScore: number;
  lastUpdated: string;
}

export interface Admin {
  username: string;
  password: string;
}