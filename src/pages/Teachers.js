import React, { useState } from "react";

export default function Teachers() {
  // Initial teachers list with periods and rate per period for salary calculation
  const [teachers, setTeachers] = useState([
    { id: 1, name: "Mohamed Ali", subject: "Math", gender: "Male", phone: "063111111", periods: 40, ratePerPeriod: 15 },
    { id: 2, name: "Aisha Ahmed", subject: "English", gender: "Female", phone: "063222222", periods: 35, ratePerPeriod: 15 }
  ]);

  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("Male");
  const [periods, setPeriods] = useState(""); // Number of periods taught
  const [ratePerPeriod, setRatePerPeriod] = useState("15"); // Default rate per period is $15

  const [search, setSearch] = useState("");
  const [viewTeacher, setViewTeacher] = useState(null);
  const [editId, setEditId] = useState(null);

  // ADD / UPDATE
  const saveTeacher = () => {
    if (!name || !subject || !phone || !periods || !ratePerPeriod) {
      alert("Please fill in all fields!");
      return;
    }

    if (editId) {
      setTeachers(
        teachers.map((t) =>
          t.id === editId
            ? { ...t, name, subject, phone, gender, periods: Number(periods), ratePerPeriod: Number(ratePerPeriod) }
            : t
        )
      );
      setEditId(null);
    } else {
      const newTeacher = {
        id: Date.now(),
        name,
        subject,
        phone,
        gender,
        periods: Number(periods),
        ratePerPeriod: Number(ratePerPeriod)
      };
      setTeachers([...teachers, newTeacher]);
    }

    // Reset Form
    setName("");
    setSubject("");
    setPhone("");
    setGender("Male");
    setPeriods("");
    setRatePerPeriod("15");
  };

  // DELETE
  const deleteTeacher = (id) => {
    if (window.confirm("Are you sure you want to delete this teacher?")) {
      setTeachers(teachers.filter((t) => t.id !== id));
      if (viewTeacher && viewTeacher.id === id) setViewTeacher(null);
    }
  };

  // EDIT
  const editTeacher = (teacher) => {
    setName(teacher.name);
    setSubject(teacher.subject);
    setPhone(teacher.phone);
    setGender(teacher.gender);
    setPeriods(teacher.periods.toString());
    setRatePerPeriod(teacher.ratePerPeriod.toString());
    setEditId(teacher.id);
  };

  // SEARCH
  const filtered = teachers.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  // STYLES (Dark Mode + Inter Font Layout)
  const styles = {
    container: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      padding: "30px",
      maxWidth: "1200px",
      margin: "0 auto",
      backgroundColor: "#0b0826", // Dark dashboard background
      color: "#e2e8f0",
      minHeight: "100vh",
    },
    title: {
      color: "#1d72f2", // Bright blue header text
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
      border: "1px solid #9e2d6c", // Pinkish border lines
      backgroundColor: "transparent",
      color: "#e2e8f0",
      fontSize: "15px",
      outline: "none",
      flex: "1",
      minWidth: "150px",
      fontFamily: "inherit",
    },
    select: {
      padding: "12px 16px",
      borderRadius: "8px",
      border: "1px solid #9e2d6c",
      backgroundColor: "#0b0826",
      color: "#a0aec0",
      fontSize: "15px",
      cursor: "pointer",
      outline: "none",
      minWidth: "110px",
      fontFamily: "inherit",
    },
    btnPrimary: {
      padding: "12px 24px",
      backgroundColor: editId ? "#1d72f2" : "#00c993", // Blue for update, Neon green for add
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontWeight: "500",
      fontSize: "15px",
      cursor: "pointer",
      fontFamily: "inherit",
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
      marginBottom: "25px",
      outline: "none",
      fontFamily: "inherit",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      backgroundColor: "transparent",
    },
    th: {
      backgroundColor: "#111b47", // Dark blue table header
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
    },
    btnDelete: {
      padding: "8px 14px",
      borderRadius: "6px",
      border: "none",
      backgroundColor: "#e53e3e", // Crimson red delete button
      color: "white",
      cursor: "pointer",
      fontSize: "13px",
      fontWeight: "500",
    },
    card: {
      marginTop: "30px",
      backgroundColor: "#111b47",
      border: "1px solid #9e2d6c",
      borderRadius: "12px",
      padding: "25px",
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎓 Teachers Management</h1>

      {/* FORM INPUTS */}
      <div style={styles.formRow}>
        <input
          style={styles.input}
          placeholder="Teacher Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <select style={styles.select} value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <input
          style={styles.input}
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {/* INPUT FOR PERIODS */}
        <input
          type="number"
          style={styles.input}
          placeholder="Periods Taught"
          value={periods}
          onChange={(e) => setPeriods(e.target.value)}
        />

        {/* INPUT FOR RATE PER PERIOD */}
        <input
          type="number"
          style={styles.input}
          placeholder="Rate per Period ($)"
          value={ratePerPeriod}
          onChange={(e) => setRatePerPeriod(e.target.value)}
        />

        <button onClick={saveTeacher} style={styles.btnPrimary}>
          {editId ? "Save Data" : "Add Teacher"}
        </button>
      </div>

      {/* SEARCH INPUT */}
      <input
        style={styles.searchInput}
        placeholder="🔍 Search teacher by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* DATA TABLE */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={{ ...styles.th, width: "5%" }}>#</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Subject</th>
            <th style={styles.th}>Periods</th>
            <th style={styles.th}>Rate</th>
            <th style={styles.th}>Total Salary</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ ...styles.td, textAlign: "center", color: "#718096" }}>
                No teachers found in the system.
              </td>
            </tr>
          ) : (
            filtered.map((teacher, i) => (
              <tr key={teacher.id}>
                <td style={styles.td}>{i + 1}</td>
                <td style={styles.td}><b>{teacher.name}</b></td>
                <td style={styles.td}>{teacher.subject}</td>
                <td style={styles.td}>{teacher.periods} periods</td>
                <td style={styles.td}>${teacher.ratePerPeriod}</td>
                
                {/* AUTOMATIC SALARY CALCULATION (Periods * Rate) */}
                <td style={{ ...styles.td, color: "#00c993", fontWeight: "600" }}>
                  ${teacher.periods * teacher.ratePerPeriod}
                </td>

                <td style={styles.td}>
                  <button style={styles.btnAction} onClick={() => setViewTeacher(teacher)}>View</button>
                  <button style={styles.btnAction} onClick={() => editTeacher(teacher)}>Edit</button>
                  <button style={styles.btnDelete} onClick={() => deleteTeacher(teacher.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* VIEW DETAILS CARD */}
      {viewTeacher && (
        <div style={styles.card}>
          <h3 style={{ marginTop: 0, marginBottom: "15px", fontSize: "18px", color: "#00c993" }}>
            ℹ️ Teacher Details & Payroll
          </h3>
          <p style={{ margin: "8px 0" }}><b>Name:</b> {viewTeacher.name}</p>
          <p style={{ margin: "8px 0" }}><b>Subject:</b> {viewTeacher.subject}</p>
          <p style={{ margin: "8px 0" }}><b>Gender:</b> {viewTeacher.gender}</p>
          <p style={{ margin: "8px 0" }}><b>Phone:</b> {viewTeacher.phone}</p>
          <p style={{ margin: "8px 0" }}><b>Total Periods:</b> {viewTeacher.periods} Classes</p>
          <p style={{ margin: "8px 0" }}><b>Rate per Period:</b> ${viewTeacher.ratePerPeriod}</p>
          <p style={{ margin: "8px 0", fontSize: "16px", color: "#00c993" }}>
            <b>Calculated Salary:</b> ${viewTeacher.periods * viewTeacher.ratePerPeriod}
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
              fontWeight: "600"
            }} 
            onClick={() => setViewTeacher(null)}
          >
            Close Details
          </button>
        </div>
      )}
    </div>
  );
}