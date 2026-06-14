import React, { useState } from "react";

export default function Exams() {
  // Load data from LocalStorage on initial render, fallback to empty array
  const [exams, setExams] = useState(() => {
    const savedExams = localStorage.getItem("school_exams");
    return savedExams ? JSON.parse(savedExams) : [];
  });

  const [studentName, setStudentName] = useState("");
  const [subject, setSubject] = useState("");
  const [score, setScore] = useState("");

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [viewExam, setViewExam] = useState(null);

  // MANUAL SAVE TO STORAGE BUTTON FUNCTION
  const handleManualSave = () => {
    localStorage.setItem("school_exams", JSON.stringify(exams));
    alert("💾 Exam records saved successfully to storage!");
  };

  // ADD / UPDATE (Temporary App State)
  const saveExam = () => {
    if (!studentName || !subject || !score) {
      alert("Please fill in all fields!");
      return;
    }

    if (editId) {
      setExams(
        exams.map((e) =>
          e.id === editId ? { ...e, studentName, subject, score: Number(score) } : e
        )
      );
      setEditId(null);
    } else {
      setExams([
        ...exams,
        {
          id: Date.now(),
          studentName,
          subject,
          score: Number(score),
        },
      ]);
    }

    setStudentName("");
    setSubject("");
    setScore("");
  };

  // DELETE
  const deleteExam = (id) => {
    if (window.confirm("Are you sure you want to delete this exam record?")) {
      setExams(exams.filter((e) => e.id !== id));
      if (viewExam && viewExam.id === id) setViewExam(null);
    }
  };

  // EDIT
  const editExam = (e) => {
    setStudentName(e.studentName);
    setSubject(e.subject);
    setScore(e.score);
    setEditId(e.id);
  };

  // SEARCH
  const filtered = exams.filter((e) =>
    e.studentName.toLowerCase().includes(search.toLowerCase())
  );

  // Helper function to calculate grades cleanly
  const calculateGrade = (scoreValue) => {
    const num = Number(scoreValue);
    if (num >= 90) return "A";
    if (num >= 80) return "B";
    if (num >= 70) return "C";
    if (num >= 60) return "D";
    return "F";
  };

  // STYLES (Dark Mode + Inter Font Layout)
  const styles = {
    container: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      padding: "30px",
      maxWidth: "1200px",
      margin: "0 auto",
      backgroundColor: "#0b0826", 
      color: "#e2e8f0",
      minHeight: "100vh",
    },
    title: {
      color: "#1d72f2", 
      marginBottom: "25px",
      fontWeight: "600",
      fontSize: "24px",
      letterSpacing: "-0.5px",
    },
    formRow: {
      display: "flex",
      gap: "15px",
      marginBottom: "25px",
      flexWrap: "wrap",
      alignItems: "center",
    },
    input: {
      padding: "12px 16px",
      borderRadius: "8px",
      border: "1px solid #9e2d6c", 
      backgroundColor: "transparent",
      color: "#e2e8f0",
      fontSize: "15px",
      outline: "none",
      flex: "1",
      minWidth: "180px",
      fontFamily: "inherit",
    },
    btnPrimary: {
      padding: "12px 24px",
      backgroundColor: editId ? "#1d72f2" : "#00c993", 
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontWeight: "500",
      fontSize: "15px",
      cursor: "pointer",
      fontFamily: "inherit",
    },
    actionRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "15px",
      marginBottom: "25px",
      flexWrap: "wrap",
    },
    searchInput: {
      padding: "12px 16px",
      borderRadius: "8px",
      border: "1px solid #9e2d6c",
      backgroundColor: "transparent",
      color: "#e2e8f0",
      fontSize: "15px",
      width: "100%",
      maxWidth: "450px",
      outline: "none",
      fontFamily: "inherit",
    },
    btnSaveStorage: {
      padding: "12px 24px",
      backgroundColor: "#1d72f2", 
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontWeight: "600",
      fontSize: "15px",
      cursor: "pointer",
      fontFamily: "inherit",
      boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      backgroundColor: "transparent",
    },
    th: {
      backgroundColor: "#111b47", 
      color: "#a0aec0", 
      padding: "15px",
      textAlign: "left",
      fontWeight: "500",
      fontSize: "15px",
      borderBottom: "1px solid #2d3748",
    },
    td: {
      padding: "15px",
      borderBottom: "1px solid #2d3748",
      fontSize: "15px",
      color: "#e2e8f0",
    },
    btnAction: {
      padding: "8px 14px",
      borderRadius: "6px",
      border: "none",
      backgroundColor: "white", 
      color: "#2d3748",
      cursor: "pointer",
      marginRight: "8px",
      fontSize: "13px",
      fontWeight: "500",
      fontFamily: "inherit",
    },
    btnDelete: {
      padding: "8px 14px",
      borderRadius: "6px",
      border: "none",
      backgroundColor: "#e53e3e", 
      color: "white",
      cursor: "pointer",
      fontSize: "13px",
      fontWeight: "500",
      fontFamily: "inherit",
    },
    card: {
      marginTop: "30px",
      backgroundColor: "#111b47",
      border: "1px solid #9e2d6c",
      borderRadius: "12px",
      padding: "25px",
      color: "#e2e8f0",
    },
    gradeBadge: (grade) => {
      let color = "#e53e3e"; 
      if (grade === "A") color = "#00c993"; 
      else if (grade === "B") color = "#1d72f2"; 
      else if (grade === "C") color = "#e2e8f0"; 
      else if (grade === "D") color = "#ecc94b"; 

      return {
        color: color,
        fontWeight: "600",
      };
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📝 Exams Management</h1>

      {/* FORM INPUTS */}
      <div style={styles.formRow}>
        <input
          style={styles.input}
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          type="number"
          style={styles.input}
          placeholder="Score"
          value={score}
          onChange={(e) => setScore(e.target.value)}
        />

        <button onClick={saveExam} style={styles.btnPrimary}>
          {editId ? "Update List" : "Add Exam"}
        </button>
      </div>

      {/* SEARCH INPUT & MANUALLY SAVE TO STORAGE BUTTON */}
      <div style={styles.actionRow}>
        <input
          style={styles.searchInput}
          placeholder="🔍 Search Student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* MANUAL SAVE BUTTON */}
        <button onClick={handleManualSave} style={styles.btnSaveStorage}>
          💾 Save Data
        </button>
      </div>

      {/* DATA TABLE */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={{ ...styles.th, width: "5%" }}>#</th>
            <th style={styles.th}>Student</th>
            <th style={styles.th}>Subject</th>
            <th style={styles.th}>Score</th>
            <th style={styles.th}>Grade</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ ...styles.td, textAlign: "center", color: "#718096" }}>
                No exam records found.
              </td>
            </tr>
          ) : (
            filtered.map((e, i) => {
              const grade = calculateGrade(e.score);

              return (
                <tr key={e.id}>
                  <td style={styles.td}>{i + 1}</td>
                  <td style={styles.td}><b>{e.studentName}</b></td>
                  <td style={styles.td}>{e.subject}</td>
                  <td style={styles.td}>{e.score}</td>
                  <td style={styles.td}>
                    <span style={styles.gradeBadge(grade)}>{grade}</span>
                  </td>

                  <td style={styles.td}>
                    <button style={styles.btnAction} onClick={() => setViewExam(e)}>
                      View
                    </button>

                    <button style={styles.btnAction} onClick={() => editExam(e)}>
                      Edit
                    </button>

                    <button style={styles.btnDelete} onClick={() => deleteExam(e.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

      {/* VIEW DETAILS CARD */}
      {viewExam && (
        <div style={styles.card}>
          <h3 style={{ marginTop: 0, marginBottom: "15px", fontSize: "18px", color: "#00c993" }}>
            ℹ️ Exam Details
          </h3>
          <p style={{ margin: "8px 0" }}><b>Student:</b> {viewExam.studentName}</p>
          <p style={{ margin: "8px 0" }}><b>Subject:</b> {viewExam.subject}</p>
          <p style={{ margin: "8px 0" }}><b>Score:</b> {viewExam.score}</p>
          <p style={{ margin: "8px 0" }}>
            <b>Grade:</b>{" "}
            <span style={styles.gradeBadge(calculateGrade(viewExam.score))}>
              {calculateGrade(viewExam.score)}
            </span>
          </p>

          <button 
            style={{ 
              marginTop: "15px", 
              padding: "10px 24px", 
              borderRadius: "8px", 
              border: "none", 
              backgroundColor: "white", 
              color: "#2d3748",
              cursor: "pointer",
              fontWeight: "600",
              fontFamily: "inherit"
            }} 
            onClick={() => setViewExam(null)}
          >
            Close Details
          </button>
        </div>
      )}
    </div>
  );
}