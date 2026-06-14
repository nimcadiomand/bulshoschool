import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import Subjects from "./pages/Subjects";
import Classes from "./pages/Classes";
import Attendance from "./pages/Attendance";
import Fees from "./pages/Fees";
import Exams from "./pages/Exams";
import Reports from "./pages/Reports";
import User from "./pages/User";
import Login from "./pages/Login";

import Sidebar from "./components/Sidebar";

function Layout({ children }) {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/" element={<Layout><Dashboard /></Layout>} />
      <Route path="/students" element={<Layout><Students /></Layout>} />
      <Route path="/teachers" element={<Layout><Teachers /></Layout>} />
      <Route path="/subjects" element={<Layout><Subjects /></Layout>} />
      <Route path="/classes" element={<Layout><Classes /></Layout>} />
      <Route path="/attendance" element={<Layout><Attendance /></Layout>} />
      <Route path="/fees" element={<Layout><Fees /></Layout>} />
      <Route path="/exams" element={<Layout><Exams /></Layout>} />
      <Route path="/reports" element={<Layout><Reports /></Layout>} />
      <Route path="/user" element={<Layout><User /></Layout>} />
    </Routes>
  );
}