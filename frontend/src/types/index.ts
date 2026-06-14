export type Role = "ADMIN" | "TEACHER" | "STUDENT";

export interface AuthUser {
  userId: number;
  username: string;
  name: string;
  role: Role;
  teacherId?: number;
  studentId?: number;
  teacherName?: string;
}

export interface Student {
  id: number;
  name: string;
  class: string;
  gender: string;
  phone: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Teacher {
  id: number;
  name: string;
  subject: string;
  gender: string;
  phone: string;
  periods: number;
  ratePerPeriod: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Subject {
  id: number;
  name: string;
  teacher: string;
  className: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ClassRecord {
  id: number;
  name: string;
  studentName: string;
  teacherName: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Exam {
  id: number;
  studentId: number;
  studentName: string;
  studentClass: string;
  subject: string;
  score: number;
  grade: string;
  examDate: string;
}

export interface DashboardStats {
  students: number;
  teachers: number;
  classes: number;
  subjects: number;
  role?: Role;
  teacherName?: string;
  studentName?: string;
  studentClass?: string;
  examCount?: number;
  exams?: number;
  users?: number;
  avgScore?: number;
  passRate?: number;
  gradeBreakdown?: { grade: string; count: number }[];
  studentsByClass?: { class: string; count: number }[];
  recentExams?: { studentName: string; studentClass: string; subject: string; score: number; grade: string }[];
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}
