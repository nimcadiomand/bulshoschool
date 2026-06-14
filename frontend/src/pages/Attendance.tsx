import { useState } from "react";
import { colors, pageStyles } from "../styles/theme";

interface AttendanceRecord {
  id: number;
  studentName: string;
  date: string;
  status: "Present" | "Absent";
}

export default function Attendance() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [studentName, setStudentName] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState<"Present" | "Absent">("Present");

  const saveRecord = () => {
    if (!studentName || !date) {
      alert("Please fill in all fields!");
      return;
    }
    setRecords([...records, { id: Date.now(), studentName, date, status }]);
    setStudentName("");
    setDate("");
    setStatus("Present");
  };

  const present = records.filter((r) => r.status === "Present").length;
  const absent = records.filter((r) => r.status === "Absent").length;

  return (
    <div style={pageStyles.container}>
      <h1 style={pageStyles.title}>📅 Attendance Management</h1>
      <p style={{ color: colors.textMuted }}>Present: {present} | Absent: {absent}</p>

      <div style={{ marginBottom: "20px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
        <input style={pageStyles.input} placeholder="Student Name" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
        <input style={pageStyles.input} type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <select style={pageStyles.select} value={status} onChange={(e) => setStatus(e.target.value as "Present" | "Absent")}>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
        <button style={pageStyles.btnPrimary()} onClick={saveRecord}>Mark Attendance</button>
      </div>

      <table style={pageStyles.table}>
        <thead>
          <tr>
            <th style={pageStyles.th}>#</th>
            <th style={pageStyles.th}>Student</th>
            <th style={pageStyles.th}>Date</th>
            <th style={pageStyles.th}>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r, i) => (
            <tr key={r.id}>
              <td style={pageStyles.td}>{i + 1}</td>
              <td style={pageStyles.td}>{r.studentName}</td>
              <td style={pageStyles.td}>{r.date}</td>
              <td style={{ ...pageStyles.td, color: r.status === "Present" ? colors.success : colors.danger, fontWeight: 600 }}>
                {r.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
