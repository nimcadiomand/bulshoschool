import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { Subject } from "../types";
import { colors, pageStyles } from "../styles/theme";

import { getUser } from "../lib/auth";

export default function Subjects() {
  const isAdmin = getUser()?.role === "ADMIN";
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [subjectName, setSubjectName] = useState("");
  const [teacher, setTeacher] = useState("");
  const [className, setClassName] = useState("");
  const [search, setSearch] = useState("");
  const [viewSubject, setViewSubject] = useState<Subject | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const loadSubjects = async () => {
    try {
      setSubjects(await api.getSubjects());
    } catch {
      alert("Failed to load subjects. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadSubjects(); }, []);

  const saveSubject = async () => {
    if (!subjectName || !teacher || !className) {
      alert("Please fill in all fields!");
      return;
    }
    const data = { name: subjectName, teacher, className };
    try {
      if (editId) {
        await api.updateSubject(editId, data);
        setEditId(null);
      } else {
        await api.createSubject(data);
      }
      await loadSubjects();
      setSubjectName(""); setTeacher(""); setClassName("");
    } catch {
      alert("Failed to save subject");
    }
  };

  const deleteSubject = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this subject?")) return;
    try {
      await api.deleteSubject(id);
      setSubjects(subjects.filter((s) => s.id !== id));
      if (viewSubject?.id === id) setViewSubject(null);
    } catch {
      alert("Failed to delete subject");
    }
  };

  const editSubject = (s: Subject) => {
    setSubjectName(s.name);
    setTeacher(s.teacher);
    setClassName(s.className);
    setEditId(s.id);
  };

  const filtered = subjects.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div style={pageStyles.container}>Loading subjects...</div>;

  return (
    <div style={pageStyles.container}>
      <h1 style={pageStyles.title}>📚 Subjects Management</h1>
      {!isAdmin && <p style={{ color: colors.textMuted, marginBottom: "16px" }}>Your assigned subjects</p>}

      {isAdmin && (
      <div style={pageStyles.formRow}>
        <input style={pageStyles.input} placeholder="Subject Name" value={subjectName} onChange={(e) => setSubjectName(e.target.value)} />
        <input style={pageStyles.input} placeholder="Teacher Name" value={teacher} onChange={(e) => setTeacher(e.target.value)} />
        <input style={pageStyles.input} placeholder="Class Name" value={className} onChange={(e) => setClassName(e.target.value)} />
        <button onClick={saveSubject} style={pageStyles.btnPrimary(!!editId)}>
          {editId ? "Update" : "Add Subject"}
        </button>
      </div>
      )}

      <input style={pageStyles.searchInput} placeholder="🔍 Search subject..." value={search} onChange={(e) => setSearch(e.target.value)} />

      <table style={pageStyles.table}>
        <thead>
          <tr>
            <th style={{ ...pageStyles.th, width: "5%" }}>#</th>
            <th style={pageStyles.th}>Subject</th>
            <th style={pageStyles.th}>Teacher</th>
            <th style={pageStyles.th}>Class</th>
            <th style={pageStyles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr><td colSpan={5} style={{ ...pageStyles.td, textAlign: "center", color: colors.textMuted }}>No subjects found.</td></tr>
          ) : (
            filtered.map((s, i) => (
              <tr key={s.id}>
                <td style={pageStyles.td}>{i + 1}</td>
                <td style={pageStyles.td}><b>{s.name}</b></td>
                <td style={pageStyles.td}>{s.teacher}</td>
                <td style={pageStyles.td}>{s.className}</td>
                <td style={pageStyles.td}>
                  <button style={pageStyles.btnAction} onClick={() => setViewSubject(s)}>View</button>
                  {isAdmin && (
                    <>
                      <button style={pageStyles.btnAction} onClick={() => editSubject(s)}>Edit</button>
                      <button style={pageStyles.btnDelete} onClick={() => deleteSubject(s.id)}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {viewSubject && (
        <div style={pageStyles.card}>
          <h3 style={{ marginTop: 0, color: colors.success }}>ℹ️ Subject Details</h3>
          <p><b>Subject:</b> {viewSubject.name}</p>
          <p><b>Teacher:</b> {viewSubject.teacher}</p>
          <p><b>Class:</b> {viewSubject.className}</p>
          <button style={{ ...pageStyles.btnAction, marginTop: "15px" }} onClick={() => setViewSubject(null)}>Close</button>
        </div>
      )}
    </div>
  );
}
