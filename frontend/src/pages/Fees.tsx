// @ts-nocheck
import React, { useState } from "react";

export default function Fees() {
  // Waxay xogta ka akhrisataa LocalStorage marka ugu horraysa ee la rando gareeyo
  const [students, setStudents] = useState(() => {
    const savedFees = localStorage.getItem("school_fees");
    return savedFees ? JSON.parse(savedFees) : [
      { id: 1, name: "Ali Hassan", fee: 50, status: "Paid" },
      { id: 2, name: "Asha Noor", fee: 50, status: "Unpaid" },
    ];
  });

  const [name, setName] = useState("");
  const [fee, setFee] = useState("");
  const [status, setStatus] = useState("Paid");

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  // BADHANKA REER KAYDINTA (MANUAL SAVE TO STORAGE)
  const handleManualSave = () => {
    localStorage.setItem("school_fees", JSON.stringify(students));
    alert("💾 Fee records successfully saved to storage!");
  };

  // ADD / UPDATE
  const saveStudent = () => {
    if (!name || !fee) {
      alert("Please fill in all fields!");
      return;
    }

    if (editId) {
      setStudents(
        students.map((s) =>
          s.id === editId
            ? { ...s, name, fee: Number(fee), status }
            : s
        )
      );
      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        name,
        fee: Number(fee),
        status,
      };
      setStudents([...students, newStudent]);
    }

    setName("");
    setFee("");
    setStatus("Paid");
  };

  // DELETE
  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this fee record?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  // EDIT
  const editStudent = (s) => {
    setName(s.name);
    setFee(s.fee);
    setStatus(s.status);
    setEditId(s.id);
  };

  // SEARCH FILTER
  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  // STYLES
  const styles = {
    container: {
      fontFamily: "'Poppins', 'Segoe UI', sans-serif",
      padding: "30px",
      maxWidth: "1200px",
      margin: "0 auto",
      backgroundColor: "#f8fafc", 
      color: "#1e293b",
      minHeight: "100vh",
    },
    title: {
      color: "#2563eb", 
      marginBottom: "25px",
      fontWeight: "600",
      fontSize: "24px",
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
      border: "1px solid #cbd5e1", 
      backgroundColor: "#ffffff",
      color: "#1e293b",
      fontSize: "15px",
      outline: "none",
      flex: "1",
      minWidth: "180px",
      fontFamily: "inherit",
    },
    select: {
      padding: "12px 16px",
      borderRadius: "8px",
      border: "1px solid #cbd5e1",
      backgroundColor: "#ffffff",
      color: "#1e293b",
      fontSize: "15px",
      cursor: "pointer",
      outline: "none",
      minWidth: "140px",
      fontFamily: "inherit",
    },
    btnPrimary: {
      padding: "12px 24px",
      backgroundColor: editId ? "#2563eb" : "#10b981", 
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
      border: "1px solid #cbd5e1",
      backgroundColor: "#ffffff",
      color: "#1e293b",
      fontSize: "15px",
      width: "100%",
      maxWidth: "450px",
      outline: "none",
      fontFamily: "inherit",
    },
    btnSaveStorage: {
      padding: "12px 24px",
      backgroundColor: "#2563eb", 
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
      backgroundColor: "#ffffff",
    },
    th: {
      backgroundColor: "#f1f5f9", 
      color: "#64748b", 
      padding: "15px",
      textAlign: "left",
      fontWeight: "500",
      fontSize: "15px",
      borderBottom: "1px solid #e2e8f0",
    },
    td: {
      padding: "15px",
      borderBottom: "1px solid #e2e8f0", 
      fontSize: "15px",
      color: "#1e293b", 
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
    statusBadge: (status) => ({
      color: status === "Paid" ? "#00c993" : "#e53e3e", 
      fontWeight: "600",
    })
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>💰 Fees Management</h1>

      {/* FORM */}
      <div style={styles.formRow}>
        <input
          style={styles.input}
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Fee Amount ($)"
          type="number"
          value={fee}
          onChange={(e) => setFee(e.target.value)}
        />

        <select
          style={styles.select}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
        </select>

        <button onClick={saveStudent} style={styles.btnPrimary}>
          {editId ? "Update Fee" : "Add Fee"}
        </button>
      </div>

      {/* SEARCH AND SAVE BAR */}
      <div style={styles.actionRow}>
        <input
          style={styles.searchInput}
          placeholder="🔍 Search Student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleManualSave} style={styles.btnSaveStorage}>
          💾 Save Data
        </button>
      </div>

      {/* DATA TABLE */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={{ ...styles.th, width: "5%" }}>#</th>
            <th style={styles.th}>Student Name</th>
            <th style={styles.th}>Fee ($)</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ ...styles.td, textAlign: "center", color: "#718096" }}>
                No fee records found.
              </td>
            </tr>
          ) : (
            filtered.map((s, i) => (
              <tr key={s.id}>
                <td style={styles.td}>{i + 1}</td>
                <td style={styles.td}><b>{s.name}</b></td>
                <td style={styles.td}>${s.fee}</td>
                <td style={styles.td}>
                  <span style={styles.statusBadge(s.status)}>
                    {s.status}
                  </span>
                </td>

                <td style={styles.td}>
                  <button style={styles.btnAction} onClick={() => editStudent(s)}>
                    Edit
                  </button>
                  <button style={styles.btnDelete} onClick={() => deleteStudent(s.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}