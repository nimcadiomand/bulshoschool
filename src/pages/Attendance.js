import React, { useState } from "react";

export default function Subjects() {
  const [subjects, setSubjects] = useState(() => {
    const savedSubjects = localStorage.getItem("school_subjects");
    return savedSubjects ? JSON.parse(savedSubjects) : [];
  });

  const [subjectName, setSubjectName] = useState("");
  const [teacher, setTeacher] = useState("");
  const [className, setClassName] = useState("");

  const [search, setSearch] = useState("");
  const [viewSubject, setViewSubject] = useState(null);
  const [editId, setEditId] = useState(null);

  const handleManualSave = () => {
    localStorage.setItem("school_subjects", JSON.stringify(subjects));
    alert("💾 Subjects successfully saved to storage!");
  };

  const saveSubject = () => {
    if (!subjectName || !teacher || !className) {
      alert("Please fill in all fields!");
      return;
    }

    if (editId) {
      setSubjects(
        subjects.map((s) =>
          s.id === editId ? { ...s, subjectName, teacher, className } : s
        )
      );
      setEditId(null);
    } else {
      const newSubject = {
        id: Date.now(),
        subjectName,
        teacher,
        className,
      };
      setSubjects([...subjects, newSubject]);
    }

    setSubjectName("");
    setTeacher("");
    setClassName("");
  };

  const deleteSubject = (id) => {
    if (window.confirm("Are you sure you want to delete this subject?")) {
      setSubjects(subjects.filter((s) => s.id !== id));
      if (viewSubject && viewSubject.id === id) setViewSubject(null);
    }
  };

  const editSubject = (subject) => {
    setSubjectName(subject.subjectName);
    setTeacher(subject.teacher);
    setClassName(subject.className);
    setEditId(subject.id);
  };

  const filtered = subjects.filter((s) =>
    s.subjectName.toLowerCase().includes(search.toLowerCase())
  );

  const styles = {
    container: { fontFamily: "'Inter', sans-serif", padding: "30px", maxWidth: "1200px", margin: "0 auto", backgroundColor: "#0b0826", color: "#e2e8f0", minHeight: "100vh" },
    title: { color: "#1d72f2", marginBottom: "25px", fontWeight: "600", fontSize: "24px" },
    formRow: { display: "flex", gap: "15px", marginBottom: "25px", flexWrap: "wrap" },
    input: { padding: "12px 16px", borderRadius: "8px", border: "1px solid #9e2d6c", backgroundColor: "transparent", color: "#e2e8f0", fontSize: "15px", flex: "1", minWidth: "180px", outline: "none" },
    btnPrimary: { padding: "12px 24px", backgroundColor: editId ? "#1d72f2" : "#00c993", color: "white", border: "none", borderRadius: "8px", fontWeight: "500", cursor: "pointer" },
    actionRow: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "15px", marginBottom: "25px", flexWrap: "wrap" },
    searchInput: { padding: "12px 16px", borderRadius: "8px", border: "1px solid #9e2d6c", backgroundColor: "transparent", color: "#e2e8f0", fontSize: "15px", width: "100%", maxWidth: "450px", outline: "none" },
    btnSaveStorage: { padding: "12px 24px", backgroundColor: "#1d72f2", color: "white", border: "none", borderRadius: "8px", fontWeight: "600", cursor: "pointer", boxShadow: "0 4px 6px rgba(0,0,0,0.2)" },
    table: { width: "100%", borderCollapse: "collapse" },
    th: { backgroundColor: "#111b47", color: "#a0aec0", padding: "15px", textAlign: "left", borderBottom: "1px solid #2d3748" },
    td: { padding: "15px", borderBottom: "1px solid #2d3748", fontSize: "15px", color: "#e2e8f0" },
    btnAction: { padding: "8px 14px", borderRadius: "6px", border: "none", backgroundColor: "white", color: "#2d3748", cursor: "pointer", marginRight: "8px" },
    btnDelete: { padding: "8px 14px", borderRadius: "6px", border: "none", backgroundColor: "#e53e3e", color: "white", cursor: "pointer" },
    card: { marginTop: "30px", backgroundColor: "#111b47", border: "1px solid #9e2d6c", borderRadius: "12px", padding: "25px", color: "#e2e8f0" }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📚 Subjects Management</h1>
      
      <div style={styles.formRow}>
        <input style={styles.input} placeholder="Subject Name" value={subjectName} onChange={(e) => setSubjectName(e.target.value)} />
        <input style={styles.input} placeholder="Teacher Name" value={teacher} onChange={(e) => setTeacher(e.target.value)} />
        <input style={styles.input} placeholder="Class Name" value={className} onChange={(e) => setClassName(e.target.value)} />
        <button onClick={saveSubject} style={styles.btnPrimary}>{editId ? "Save Data" : "Add Subject"}</button>
      </div>

      <div style={styles.actionRow}>
        <input style={styles.searchInput} placeholder="🔍 Search subject..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <button onClick={handleManualSave} style={styles.btnSaveStorage}>💾 Save Data</button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={{ ...styles.th, width: "5%" }}>#</th>
            <th style={styles.th}>Subject</th>
            <th style={styles.th}>Teacher</th>
            <th style={styles.th}>Class</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr><td colSpan="5" style={{ ...styles.td, textAlign: "center", color: "#718096" }}>No subjects found in the system.</td></tr>
          ) : (
            filtered.map((subject, i) => (
              <tr key={subject.id}>
                <td style={styles.td}>{i + 1}</td>
                <td style={styles.td}><b>{subject.subjectName}</b></td>
                <td style={styles.td}>{subject.teacher}</td>
                <td style={styles.td}>{subject.className}</td>
                <td style={styles.td}>
                  <button style={styles.btnAction} onClick={() => setViewSubject(subject)}>View</button>
                  <button style={styles.btnAction} onClick={() => editSubject(subject)}>Edit</button>
                  <button style={styles.btnDelete} onClick={() => deleteSubject(subject.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {viewSubject && (
        <div style={styles.card}>
          <h3 style={{ marginTop: 0, color: "#00c993" }}>ℹ️ Subject Details</h3>
          <p><b>Subject:</b> {viewSubject.subjectName}</p>
          <p><b>Teacher:</b> {viewSubject.teacher}</p>
          <p><b>Class:</b> {viewSubject.className}</p>
          <button style={{ padding: "10px 24px", borderRadius: "8px", border: "none", cursor: "pointer", backgroundColor: "white", color: "#2d3748", fontWeight: "600" }} onClick={() => setViewSubject(null)}>Close</button>
        </div>
      )}
    </div>
  );
}