import React, { useState } from "react";

export default function Classes() {
  // Load data from LocalStorage on initial render, fall back to empty array if none exists
  const [classes, setClasses] = useState(() => {
    const savedClasses = localStorage.getItem("school_classes");
    return savedClasses ? JSON.parse(savedClasses) : [];
  });

  const [className, setClassName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [teacher, setTeacher] = useState("");

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [viewClass, setViewClass] = useState(null);

  // MANUAL SAVE TO STORAGE BUTTON FUNCTION
  const handleManualSave = () => {
    localStorage.setItem("school_classes", JSON.stringify(classes));
    alert("💾 Class Data saved successfully to storage!");
  };

  // ADD / UPDATE (Temporary App State)
  const saveClass = () => {
    if (!className || !studentName || !teacher) {
      alert("Please fill in all fields!");
      return;
    }

    if (editId) {
      setClasses(
        classes.map((c) =>
          c.id === editId
            ? { ...c, className, studentName, teacher }
            : c
        )
      );
      setEditId(null);
    } else {
      const newClass = {
        id: Date.now(),
        className,
        studentName,
        teacher,
      };
      setClasses([...classes, newClass]);
    }

    setClassName("");
    setStudentName("");
    setTeacher("");
  };

  // DELETE
  const deleteClass = (id) => {
    if (window.confirm("Are you sure you want to delete this class?")) {
      setClasses(classes.filter((c) => c.id !== id));
      if (viewClass && viewClass.id === id) setViewClass(null);
    }
  };

  // EDIT
  const editClass = (c) => {
    setClassName(c.className);
    setStudentName(c.studentName);
    setTeacher(c.teacher);
    setEditId(c.id);
  };

  // SEARCH
  const filtered = classes.filter((c) =>
    c.className.toLowerCase().includes(search.toLowerCase())
  );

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
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🏫 Classes Management</h1>

      {/* FORM INPUTS */}
      <div style={styles.formRow}>
        <input
          style={styles.input}
          placeholder="Class Name"
          value={className}
          onChange={(e) => setClassName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Teacher Name"
          value={teacher}
          onChange={(e) => setTeacher(e.target.value)}
        />

        <button onClick={saveClass} style={styles.btnPrimary}>
          {editId ? "Update List" : "Add to List"}
        </button>
      </div>

      {/* SEARCH INPUT & MANUALLY SAVE TO STORAGE BUTTON */}
      <div style={styles.actionRow}>
        <input
          style={styles.searchInput}
          placeholder="🔍 Search class..."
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
            <th style={styles.th}>Class Name</th>
            <th style={styles.th}>Student Name</th>
            <th style={styles.th}>Teacher Name</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ ...styles.td, textAlign: "center", color: "#718096" }}>
                No classes found in the system.
              </td>
            </tr>
          ) : (
            filtered.map((c, i) => (
              <tr key={c.id}>
                <td style={styles.td}>{i + 1}</td>
                <td style={styles.td}><b>{c.className}</b></td>
                <td style={styles.td}>{c.studentName}</td>
                <td style={styles.td}>{c.teacher}</td>

                <td style={styles.td}>
                  <button style={styles.btnAction} onClick={() => setViewClass(c)}>
                    View
                  </button>

                  <button style={styles.btnAction} onClick={() => editClass(c)}>
                    Edit
                  </button>

                  <button style={styles.btnDelete} onClick={() => deleteClass(c.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* VIEW DETAILS CARD */}
      {viewClass && (
        <div style={styles.card}>
          <h3 style={{ marginTop: 0, marginBottom: "15px", fontSize: "18px", color: "#00c993" }}>
            ℹ️ Class Details
          </h3>
          <p style={{ margin: "8px 0" }}><b>Class Name:</b> {viewClass.className}</p>
          <p style={{ margin: "8px 0" }}><b>Student Name:</b> {viewClass.studentName}</p>
          <p style={{ margin: "8px 0" }}><b>Teacher Name:</b> {viewClass.teacher}</p>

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
            onClick={() => setViewClass(null)}
          >
            Close Details
          </button>
        </div>
      )}
    </div>
  );
}