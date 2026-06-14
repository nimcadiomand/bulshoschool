import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import Subjects from "./pages/Subjects";
import Classes from "./pages/Classes";
import Attendance from "./pages/Attendance";
import Fees from "./pages/Fees";
import Exams from "./pages/Exams";
import ExamResults from "./pages/ExamResults";
import Reports from "./pages/Reports";
import Login from "./pages/Login";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";
import { isAuthenticated } from "./lib/auth";

interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "20px", overflowY: "auto", backgroundColor: "#f8fafc" }}>
        {children}
      </div>
    </div>
  );
}

function ProtectedLayout({ children, roles }: { children: React.ReactNode; roles?: ("ADMIN" | "TEACHER" | "STUDENT")[] }) {
  return (
    <ProtectedRoute roles={roles}>
      <Layout>{children}</Layout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={isAuthenticated() ? <Navigate to="/" /> : <Login />} />

      <Route path="/" element={<ProtectedLayout><Dashboard /></ProtectedLayout>} />
      <Route path="/students" element={<ProtectedLayout roles={["ADMIN", "TEACHER"]}><Students /></ProtectedLayout>} />
      <Route path="/teachers" element={<ProtectedLayout roles={["ADMIN"]}><Teachers /></ProtectedLayout>} />
      <Route path="/subjects" element={<ProtectedLayout roles={["ADMIN", "TEACHER"]}><Subjects /></ProtectedLayout>} />
      <Route path="/classes" element={<ProtectedLayout roles={["ADMIN", "TEACHER", "STUDENT"]}><Classes /></ProtectedLayout>} />
      <Route path="/attendance" element={<ProtectedLayout roles={["ADMIN"]}><Attendance /></ProtectedLayout>} />
      <Route path="/fees" element={<ProtectedLayout roles={["ADMIN"]}><Fees /></ProtectedLayout>} />
      <Route path="/exams" element={<ProtectedLayout roles={["ADMIN", "TEACHER", "STUDENT"]}><Exams /></ProtectedLayout>} />
      <Route path="/exam-results" element={<ProtectedLayout roles={["STUDENT"]}><ExamResults /></ProtectedLayout>} />
      <Route path="/reports" element={<ProtectedLayout roles={["ADMIN"]}><Reports /></ProtectedLayout>} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
