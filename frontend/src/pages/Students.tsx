import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { Student } from "../types";
import { colors, pageStyles } from "../styles/theme";

import { getUser } from "../lib/auth";

export default function Students() {
  const user = getUser();
  const isAdmin = user?.role === "ADMIN";
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [gender, setGender] = useState("Male");
  const [phone, setPhone] = useState("");
  const [search, setSearch] = useState("");
  const [viewStudent, setViewStudent] = useState<Student | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const loadStudents = async () => {
    try {
      setStudents(await api.getStudents());
    } catch {
      alert("Failed to load students. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadStudents(); }, []);

  const saveStudent = async () => {
    if (!name || !studentClass || !phone) {
      alert("Fadlan buuxi meelaha banaan!");
      return;
    }
    try {
      if (editId !== null) {
        await api.updateStudent(editId, { name, class: studentClass, gender, phone });
        setEditId(null);
      } else {
        await api.createStudent({ name, class: studentClass, gender, phone });
      }
      await loadStudents();
      setName(""); setStudentClass(""); setGender("Male"); setPhone("");
    } catch {
      alert("Failed to save student");
    }
  };

  const deleteStudent = async (id: number) => {
    try {
      await api.deleteStudent(id);
      setStudents(students.filter((s) => s.id !== id));
      if (viewStudent?.id === id) setViewStudent(null);
    } catch {
      alert("Failed to delete student");
    }
  };

  const editStudent = (s: Student) => {
    setName(s.name);
    setStudentClass(s.class);
    setGender(s.gender);
    setPhone(s.phone);
    setEditId(s.id);
  };

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div style={pageStyles.container}>Loading students...</div>;

  return (
    <div style={pageStyles.container}>
      <h1 style={pageStyles.title}>👨‍🎓 Students Management</h1>
      {!isAdmin && <p style={{ color: colors.textMuted, marginBottom: "16px" }}>Students in your classes</p>}

      {isAdmin && (
      <div style={pageStyles.formRow}>
        <input placeholder="Student Name" value={name} onChange={(e) => setName(e.target.value)} style={pageStyles.input} />
        <input placeholder="Class" value={studentClass} onChange={(e) => setStudentClass(e.target.value)} style={pageStyles.input} />
        <select value={gender} onChange={(e) => setGender(e.target.value)} style={pageStyles.select}>
          <option>Male</option>
          <option>Female</option>
        </select>
        <input placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} style={pageStyles.input} />
        <button onClick={saveStudent} style={pageStyles.btnPrimary(editId !== null)}>
          {editId !== null ? "Update" : "Add Student"}
        </button>
      </div>
      )}

      <input
        placeholder="🔍 Search student by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ ...pageStyles.searchInput, marginBottom: "20px" }}
      />

      <div style={{ overflowX: "auto" }}>
        <table style={pageStyles.table}>
          <thead>
            <tr>
              <th style={pageStyles.th}>#</th>
              <th style={pageStyles.th}>Name</th>
              <th style={pageStyles.th}>Class</th>
              <th style={pageStyles.th}>Gender</th>
              <th style={pageStyles.th}>Phone</th>
              <th style={pageStyles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={s.id}>
                <td style={pageStyles.td}>{i + 1}</td>
                <td style={{ ...pageStyles.td, fontWeight: "500" }}>{s.name}</td>
                <td style={pageStyles.td}>{s.class}</td>
                <td style={pageStyles.td}>{s.gender}</td>
                <td style={pageStyles.td}>{s.phone}</td>
                <td style={pageStyles.td}>
                  <button onClick={() => setViewStudent(s)} style={pageStyles.btnAction}>View</button>
                  {isAdmin && (
                    <>
                      <button onClick={() => editStudent(s)} style={pageStyles.btnAction}>Edit</button>
                      <button onClick={() => deleteStudent(s.id)} style={pageStyles.btnDelete}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewStudent && (
        <div style={pageStyles.card}>
          <h3 style={{ marginTop: 0, fontSize: "18px", borderBottom: `1px solid ${colors.border}`, paddingBottom: "10px" }}>
            📋 Student Details
          </h3>
          <p><b>Name:</b> {viewStudent.name}</p>
          <p><b>Class:</b> {viewStudent.class}</p>
          <p><b>Gender:</b> {viewStudent.gender}</p>
          <p><b>Phone:</b> {viewStudent.phone}</p>
          <button onClick={() => setViewStudent(null)} style={{ ...pageStyles.btnDelete, marginTop: "15px", width: "100%" }}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}
