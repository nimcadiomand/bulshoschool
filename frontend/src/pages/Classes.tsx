import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { ClassRecord } from "../types";
import { colors, pageStyles } from "../styles/theme";

import { getUser } from "../lib/auth";

export default function Classes() {
  const user = getUser();
  const isAdmin = user?.role === "ADMIN";
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [className, setClassName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [teacher, setTeacher] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [viewClass, setViewClass] = useState<ClassRecord | null>(null);
  const [loading, setLoading] = useState(true);

  const loadClasses = async () => {
    try {
      setClasses(await api.getClasses());
    } catch {
      alert("Failed to load classes. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadClasses(); }, []);

  const saveClass = async () => {
    if (!className || !studentName || !teacher) {
      alert("Please fill in all fields!");
      return;
    }
    const data = { name: className, studentName, teacherName: teacher };
    try {
      if (editId) {
        await api.updateClass(editId, data);
        setEditId(null);
      } else {
        await api.createClass(data);
      }
      await loadClasses();
      setClassName(""); setStudentName(""); setTeacher("");
    } catch {
      alert("Failed to save class");
    }
  };

  const deleteClass = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this class?")) return;
    try {
      await api.deleteClass(id);
      setClasses(classes.filter((c) => c.id !== id));
      if (viewClass?.id === id) setViewClass(null);
    } catch {
      alert("Failed to delete class");
    }
  };

  const editClass = (c: ClassRecord) => {
    setClassName(c.name);
    setStudentName(c.studentName);
    setTeacher(c.teacherName);
    setEditId(c.id);
  };

  const filtered = classes.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div style={pageStyles.container}>Loading classes...</div>;

  return (
    <div style={pageStyles.container}>
      <h1 style={pageStyles.title}>🏫 Classes Management</h1>
      {user?.role === "TEACHER" && <p style={{ color: colors.textMuted, marginBottom: "16px" }}>Your assigned classes</p>}
      {user?.role === "STUDENT" && <p style={{ color: colors.textMuted, marginBottom: "16px" }}>Your class information</p>}

      {isAdmin && (
      <div style={pageStyles.formRow}>
        <input style={pageStyles.input} placeholder="Class Name" value={className} onChange={(e) => setClassName(e.target.value)} />
        <input style={pageStyles.input} placeholder="Student Name" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
        <input style={pageStyles.input} placeholder="Teacher Name" value={teacher} onChange={(e) => setTeacher(e.target.value)} />
        <button onClick={saveClass} style={pageStyles.btnPrimary(!!editId)}>
          {editId ? "Update List" : "Add to List"}
        </button>
      </div>
      )}

      {isAdmin && (
      <input style={pageStyles.searchInput} placeholder="🔍 Search class..." value={search} onChange={(e) => setSearch(e.target.value)} />
      )}

      <table style={pageStyles.table}>
        <thead>
          <tr>
            <th style={{ ...pageStyles.th, width: "5%" }}>#</th>
            <th style={pageStyles.th}>Class Name</th>
            <th style={pageStyles.th}>Student Name</th>
            <th style={pageStyles.th}>Teacher Name</th>
            <th style={pageStyles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr><td colSpan={5} style={{ ...pageStyles.td, textAlign: "center", color: colors.textMuted }}>No classes found.</td></tr>
          ) : (
            filtered.map((c, i) => (
              <tr key={c.id}>
                <td style={pageStyles.td}>{i + 1}</td>
                <td style={pageStyles.td}><b>{c.name}</b></td>
                <td style={pageStyles.td}>{c.studentName}</td>
                <td style={pageStyles.td}>{c.teacherName}</td>
                <td style={pageStyles.td}>
                  <button style={pageStyles.btnAction} onClick={() => setViewClass(c)}>View</button>
                  {isAdmin && (
                    <>
                      <button style={pageStyles.btnAction} onClick={() => editClass(c)}>Edit</button>
                      <button style={pageStyles.btnDelete} onClick={() => deleteClass(c.id)}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {viewClass && (
        <div style={pageStyles.card}>
          <h3 style={{ marginTop: 0, color: colors.success }}>ℹ️ Class Details</h3>
          <p><b>Class Name:</b> {viewClass.name}</p>
          <p><b>Student Name:</b> {viewClass.studentName}</p>
          <p><b>Teacher Name:</b> {viewClass.teacherName}</p>
          <button style={{ ...pageStyles.btnAction, marginTop: "15px" }} onClick={() => setViewClass(null)}>Close Details</button>
        </div>
      )}
    </div>
  );
}
