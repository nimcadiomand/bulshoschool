import type {
  AuthUser,
  ClassRecord,
  DashboardStats,
  Exam,
  LoginResponse,
  Student,
  Subject,
  Teacher,
} from "../types";
import { getToken } from "../lib/auth";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5001/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const token = getToken();
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });

  if (response.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
    throw new Error("Session expired");
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Request failed" }));
    throw new Error(error.error || "Request failed");
  }

  return response.json();
}

export const api = {
  login: (username: string, password: string) =>
    request<LoginResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),

  getDashboard: () => request<DashboardStats>("/dashboard"),

  getStudents: () => request<Student[]>("/students"),
  createStudent: (data: Omit<Student, "id">) =>
    request<Student>("/students", { method: "POST", body: JSON.stringify(data) }),
  updateStudent: (id: number, data: Omit<Student, "id">) =>
    request<Student>(`/students/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteStudent: (id: number) =>
    request<{ message: string }>(`/students/${id}`, { method: "DELETE" }),

  getTeachers: () => request<Teacher[]>("/teachers"),
  createTeacher: (data: Omit<Teacher, "id">) =>
    request<Teacher>("/teachers", { method: "POST", body: JSON.stringify(data) }),
  updateTeacher: (id: number, data: Omit<Teacher, "id">) =>
    request<Teacher>(`/teachers/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteTeacher: (id: number) =>
    request<{ message: string }>(`/teachers/${id}`, { method: "DELETE" }),

  getSubjects: () => request<Subject[]>("/subjects"),
  createSubject: (data: Omit<Subject, "id">) =>
    request<Subject>("/subjects", { method: "POST", body: JSON.stringify(data) }),
  updateSubject: (id: number, data: Omit<Subject, "id">) =>
    request<Subject>(`/subjects/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteSubject: (id: number) =>
    request<{ message: string }>(`/subjects/${id}`, { method: "DELETE" }),

  getClasses: () => request<ClassRecord[]>("/classes"),
  createClass: (data: Omit<ClassRecord, "id">) =>
    request<ClassRecord>("/classes", { method: "POST", body: JSON.stringify(data) }),
  updateClass: (id: number, data: Omit<ClassRecord, "id">) =>
    request<ClassRecord>(`/classes/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteClass: (id: number) =>
    request<{ message: string }>(`/classes/${id}`, { method: "DELETE" }),

  getExams: () => request<Exam[]>("/exams"),
  createExam: (data: { studentId: number; subject: string; score: number }) =>
    request<Exam>("/exams", { method: "POST", body: JSON.stringify(data) }),
  createBulkExams: (data: {
    className: string;
    subject: string;
    scores: { studentId: number; score: number }[];
  }) =>
    request<{ message: string; exams: Exam[] }>("/exams/bulk", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  deleteExam: (id: number) =>
    request<{ message: string }>(`/exams/${id}`, { method: "DELETE" }),
};

export type { AuthUser };
