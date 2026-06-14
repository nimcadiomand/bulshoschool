import React, { useState } from "react";

export default function Dashboard() {
  // Array of students for dynamic update
  const [studentsList, setStudentsList] = useState([
    { id: 1, name: "Ahmed Mohamed" },
    { id: 2, name: "Aamina Cali" },
    { id: 3, name: "Xasan Cumar" }
  ]);

  const [teachers] = useState(15);
  const [classes] = useState(8);

  const studentsCount = studentsList.length;
  const present = 85;
  const absent = 15;

  // 1. ADD STUDENT
  const handleAddStudent = () => {
    const name = prompt("Please enter the name of the new student:");
    if (name && name.trim() !== "") {
      const newStudent = {
        id: Date.now(),
        name: name.trim()
      };
      setStudentsList([...studentsList, newStudent]);
      alert(`🎉 The student has been added successfully: ${name}`);
    }
  };

  // 2. VIEW STUDENTS
  const handleViewStudents = () => {
    if (studentsList.length === 0) {
      alert("⚠️ There are currently no students in the list!");
      return;
    }
    const names = studentsList.map((s, index) => `${index + 1}. ${s.name}`).join("\n");
    alert(`📋 Student List:\n\n${names}`);
  };

  // 3. DELETE STUDENT
  const handleDeleteStudent = () => {
    if (studentsList.length === 0) {
      alert("❌ There are no students to delete.!");
      return;
    }
    
    const options = studentsList.map((s, index) => `${index + 1}. ${s.name}`).join("\n");
    const choice = prompt(`Enter the student number you want to delete:\n\n${options}`);
    const studentIndex = parseInt(choice) - 1;
    
    if (studentIndex >= 0 && studentIndex < studentsList.length) {
      const deletedStudent = studentsList[studentIndex];
      const updatedList = studentsList.filter((_, index) => index !== studentIndex);
      setStudentsList(updatedList);
      alert(`🗑The student has been deleted : ${deletedStudent.name}`);
    } else if (choice !== null) {
      alert("❌The number you entered is invalid. !");
    }
  };

  // STYLES (Dark Theme Layout aligned with Inter Font)
  const styles = {
    container: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      padding: "30px",
      maxWidth: "1100px",
      margin: "0 auto",
      backgroundColor: "#0b082602", // Dark Background from image
      color: "#e2e8f0",
      minHeight: "100vh",
    },
    title: {
      color: "#1d72f2", // Bright Blue title
      marginBottom: "25px",
      fontWeight: "600",
      fontSize: "24px",
      letterSpacing: "-0.5px",
    },
    cardRow: {
      display: "flex",
      gap: "20px",
      flexWrap: "wrap",
    },
    mainSection: {
      display: "flex",
      gap: "25px",
      marginTop: "35px",
      flexWrap: "wrap",
    },
    box: {
      flex: "1",
      minWidth: "280px",
      backgroundColor: "#111b47", // Card and container backgrounds
      padding: "25px",
      borderRadius: "12px",
      border: "1px solid #9e2d6c", // Pink/Purple border lines
    },
    boxTitle: {
      color: "#e2e8f0",
      marginTop: 0,
      marginBottom: "20px",
      fontSize: "16px",
      fontWeight: "500",
    },
    chartContainer: {
      display: "flex",
      alignItems: "flex-end",
      height: "200px",
      gap: "12px",
      backgroundColor: "#0b0826",
      padding: "15px",
      borderRadius: "8px",
      border: "1px solid #2d3748",
    },
    attendanceLabels: {
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      marginTop: "20px",
    },
    labelItem: {
      fontSize: "14px",
      fontWeight: "500",
      margin: 0,
    },
    btnGroup: {
      marginTop: "35px",
      display: "flex",
      gap: "12px",
      flexWrap: "wrap",
    },
    btnBlue: {
      padding: "12px 24px",
      backgroundColor: "#00c993", // Neon Green for Action Add
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "500",
      fontSize: "14px",
      fontFamily: "inherit",
    },
    btnSlate: {
      padding: "12px 24px",
      backgroundColor: "white", // White look for default/view action buttons
      color: "#2d3748",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "500",
      fontSize: "14px",
      fontFamily: "inherit",
    },
    btnRed: {
      padding: "12px 24px",
      backgroundColor: "#e53e3e", // Crimson Red for delete actions
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "600",
      fontSize: "14px",
      fontFamily: "inherit",
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📊 School Dashboard</h1>

      {/* CARDS COUNTERS */}
      <div style={styles.cardRow}>
        <Card title="Total Students" value={studentsCount} color="#1d72f2" />
        <Card title="Total Teachers" value={teachers} color="#00c993" />
        <Card title="Total Classes" value={classes} color="#ecc94b" />
      </div>

      {/* CHARTS GRAPH SECTION */}
      <div style={styles.mainSection}>
        
        {/* BAR GRAPH */}
        <div style={styles.box}>
          <h4 style={styles.boxTitle}>增 Students Activity</h4>
          <div style={styles.chartContainer}>
            <Bar h={80} />
            <Bar h={140} />
            <Bar h={110} />
            <Bar h={180} />
            <Bar h={150} />
            <Bar h={200} />
          </div>
        </div>

        {/* CIRCLE CHART */}
        <div style={styles.box}>
          <h4 style={styles.boxTitle}>🎯 Attendance</h4>
          <div
            style={{
              width: "140px",
              height: "140px",
              borderRadius: "50%",
              margin: "10px auto",
              background: `conic-gradient(
                #1d72f2 ${present}%, 
                #e53e3e ${present}% 100%
              )`,
            }}
          ></div>

          <div style={styles.attendanceLabels}>
            <p style={{ ...styles.labelItem, color: "#1d72f2" }}>
              ● Present: {present}%
            </p>
            <p style={{ ...styles.labelItem, color: "#e53e3e" }}>
              ● Absent: {absent}%
            </p>
          </div>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div style={styles.btnGroup}>
        <button onClick={handleAddStudent} style={styles.btnBlue}>➕ Add Student</button>
        <button onClick={handleViewStudents} style={styles.btnSlate}>👀 View Students</button>
        <button onClick={handleDeleteStudent} style={styles.btnRed}>🗑 Delete Student</button>
      </div>
    </div>
  );
}

/* ---------- INTERNAL CARD COMPONENT ---------- */
function Card({ title, value, color }) {
  return (
    <div
      style={{
        flex: "1",
        minWidth: "220px",
        padding: "20px",
        borderRadius: "10px",
        backgroundColor: "#111b47", // Inside Dark blue from layout
        borderLeft: `5px solid ${color}`, // Styled line highlight
        borderTop: "1px solid #2d3748",
        borderRight: "1px solid #2d3748",
        borderBottom: "1px solid #2d3748",
      }}
    >
      <h5 style={{ color: "#a0aec0", margin: "0 0 8px 0", fontSize: "14px", fontWeight: "400" }}>{title}</h5>
      <h2 style={{ color: "#e2e8f0", margin: 0, fontSize: "24px", fontWeight: "600" }}>{value}</h2>
    </div>
  );
}

/* ---------- INTERNAL BAR GRAPH COMPONENT ---------- */
function Bar({ h }) {
  return (
    <div
      style={{
        flex: 1,
        maxWidth: "30px",
        height: `${h}px`,
        background: "linear-gradient(180deg, #1d72f2 0%, #0b0826 100%)", // Highlighting blue gradient
        borderRadius: "4px 4px 0 0",
        border: "1px solid #9e2d6c"
      }}
    ></div>
  );
}