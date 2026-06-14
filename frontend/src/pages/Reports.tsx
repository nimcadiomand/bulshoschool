// @ts-nocheck
import React, { useState } from "react";

export default function Reports() {
  const [reports, setReports] = useState([
    { id: 1, name: "Maxamed Cali", session: "Morning", fee: "Paid" },
    { id: 2, name: "Fadumo Axmed", session: "Afternoon", fee: "Unpaid" }
  ]);

  const [name, setName] = useState("");
  const [session, setSession] = useState("Morning");
  const [fee, setFee] = useState("Paid");
  const [editId, setEditId] = useState(null);

  // ADD / UPDATE
  const saveReport = () => {
    if (!name) return alert("Fadlan qor magaca ardayga!");

    if (editId) {
      setReports(
        reports.map((r) =>
          r.id === editId ? { ...r, name, session, fee } : r
        )
      );
      setEditId(null);
    } else {
      const newReport = {
        id: Date.now(),
        name,
        session,
        fee,
      };
      setReports([...reports, newReport]);
    }

    setName("");
    setSession("Morning");
    setFee("Paid");
  };

  // DELETE
  const deleteReport = (id) => {
    if (window.confirm("Ma hubtaa inaad tirtirto report-kan?")) {
      setReports(reports.filter((r) => r.id !== id));
    }
  };

  // EDIT
  const editReport = (r) => {
    setName(r.name);
    setSession(r.session);
    setFee(r.fee);
    setEditId(r.id);
  };

  // PRINT
  const handlePrint = () => {
    window.print();
  };

  // STYLES (Dark Theme + Inter Font Layout)
  const styles = {
    container: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", // Fartii oo loo beddelay 'Inter' oo aad u nadiif ah
      padding: "30px",
      maxWidth: "1100px",
      margin: "0 auto",
      backgroundColor: "#f8fafc", 
      color: "#1e293b",
      minHeight: "100vh",
    },
    headerRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "25px",
    },
    title: {
      color: "#2563eb", 
      margin: 0,
      fontWeight: "600",
      fontSize: "24px",
      letterSpacing: "-0.5px",
    },
    formRow: {
      display: "flex",
      gap: "15px",
      marginBottom: "30px",
      flexWrap: "wrap",
      alignItems: "center",
      backgroundColor: "transparent",
    },
    input: {
      padding: "12px 16px",
      borderRadius: "8px",
      border: "1px solid #cbd5e1", 
      backgroundColor: "transparent",
      color: "#a0aec0",
      fontSize: "15px",
      outline: "none",
      flex: "1",
      minWidth: "200px",
      fontFamily: "inherit",
    },
    select: {
      padding: "12px 16px",
      borderRadius: "8px",
      border: "1px solid #cbd5e1",
      backgroundColor: "#ffffff",
      color: "#a0aec0",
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
    btnPrint: {
      padding: "12px 24px",
      backgroundColor: "#10b981", 
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontWeight: "500",
      fontSize: "15px",
      cursor: "pointer",
      fontFamily: "inherit",
    },
    table: {
      width: "100%",
      marginTop: "10px",
      borderCollapse: "collapse",
      backgroundColor: "transparent",
    },
    th: {
      backgroundColor: "#f1f5f9", 
      color: "#4a5568", 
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
      color: "#4a5568",
    },
    btnAction: {
      padding: "8px 16px",
      borderRadius: "6px",
      border: "none",
      backgroundColor: "white", 
      color: "#2d3748",
      cursor: "pointer",
      marginRight: "8px",
      fontSize: "14px",
      fontWeight: "500",
      fontFamily: "inherit",
    },
    btnDelete: {
      padding: "8px 16px",
      borderRadius: "6px",
      border: "none",
      backgroundColor: "#e53e3e", 
      color: "white",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "500",
      fontFamily: "inherit",
    },
    feeBadge: (feeStatus) => ({
      color: feeStatus === "Paid" ? "#00c993" : "#e53e3e", 
      fontWeight: "600",
    })
  };

  return (
    <div style={styles.container}>
      
      {/* PRINT MEDIA CSS STYLING */}
      <style>{`
        @media print {
          body { background: white !important; color: black !important; padding: 0; }
          .no-print { display: none !important; }
          table { width: 100%; border: 1px solid #cbd5e1 !important; border-collapse: collapse; }
          th { background: #f1f5f9 !important; color: #1e293b !important; border: 1px solid #cbd5e1 !important; padding: 12px !important; }
          td { border: 1px solid #cbd5e1 !important; color: black !important; padding: 12px !important; }
        }
      `}</style>

      {/* HEADER SECTION */}
      <div style={styles.headerRow}>
        <h1 style={styles.title}>📊 Reports Page</h1>
        <button onClick={handlePrint} style={styles.btnPrint} className="no-print">
          🖨️ Print Report
        </button>
      </div>

      {/* FORM SECTION */}
      <div style={styles.formRow} className="no-print">
        <input
          style={styles.input}
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select style={styles.select} value={session} onChange={(e) => setSession(e.target.value)}>
          <option value="Morning">Morning</option>
          <option value="Afternoon">Afternoon</option>
        </select>

        <select style={styles.select} value={fee} onChange={(e) => setFee(e.target.value)}>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
        </select>

        <button onClick={saveReport} style={styles.btnPrimary}>
          {editId ? "Update Data" : "Add Report"}
        </button>
      </div>

      {/* DATA TABLE */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={{ ...styles.th, width: "5%" }}>#</th>
            <th style={styles.th}>Student Name</th>
            <th style={styles.th}>Session</th>
            <th style={styles.th}>Fee Status</th>
            <th style={styles.th} className="no-print">Action</th>
          </tr>
        </thead>

        <tbody>
          {reports.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ ...styles.td, textAlign: "center", color: "#718096" }}>
                No report data found.
              </td>
            </tr>
          ) : (
            reports.map((r, i) => (
              <tr key={r.id}>
                <td style={styles.td}>{i + 1}</td>
                <td style={styles.td}>{r.name}</td>
                <td style={styles.td}>{r.session}</td>
                <td style={styles.td}>
                  <span style={styles.feeBadge(r.fee)}>
                    {r.fee}
                  </span>
                </td>

                <td style={styles.td} className="no-print">
                  <button style={styles.btnAction} onClick={() => editReport(r)}>
                    Edit
                  </button>
                  <button style={styles.btnDelete} onClick={() => deleteReport(r.id)}>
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