import React, { useState, useEffect } from "react";

export default function Students() {
  // LOAD saved data
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [gender, setGender] = useState("Male");
  const [phone, setPhone] = useState("");

  const [search, setSearch] = useState("");
  const [viewStudent, setViewStudent] = useState(null);
  const [editId, setEditId] = useState(null);

  // AUTO SAVE (marka data is beddelo)
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const saveStudent = () => {
    if (!name || !studentClass || !phone) {
      alert("Fadlan buuxi meelaha banaan!");
      return;
    }

    if (editId !== null) {
      setStudents(
        students.map((s) =>
          s.id === editId
            ? { ...s, name, class: studentClass, gender, phone }
            : s
        )
      );
      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        name,
        class: studentClass,
        gender,
        phone,
      };

      setStudents([...students, newStudent]);
    }

    setName("");
    setStudentClass("");
    setGender("Male");
    setPhone("");
  };

  // MANUAL SAVE BUTTON
  const saveData = () => {
    localStorage.setItem("students", JSON.stringify(students));
    alert("Xogtii waa la kaydiyay si guul leh!");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));

    if (viewStudent?.id === id) {
      setViewStudent(null);
    }
  };

  const editStudent = (s) => {
    setName(s.name);
    setStudentClass(s.class);
    setGender(s.gender);
    setPhone(s.phone);
    setEditId(s.id);
  };

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  // Qaabka guud ee farta iyo background-ka bogga
  const pageStyle = {
    padding: "30px",
    fontFamily: "'Inter', 'Segoe UI', Roboto, sans-serif",
    backgroundColor: "rgb(10, 7, 36)",
    minHeight: "100vh",
    color: "#1164f5d7"
  };

  return (
    <div style={pageStyle}>
      <h1 style={{ fontSize: "18px", fontWeight: "500", marginBottom: "20px" }}>
        👨‍🎓 Students Management
      </h1>

      {/* INPUT FORM */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "25px", flexWrap: "wrap", alignItems: "center" }}>
        <input
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Class"
          value={studentClass}
          onChange={(e) => setStudentClass(e.target.value)}
          style={inputStyle}
        />

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          style={selectStyle}
        >
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={inputStyle}
        />

        <button onClick={saveStudent} style={btnGreen}>
          {editId !== null ? "Update" : "Add Student"}
        </button>

        <button onClick={saveData} style={btnBlue}>
          Save Data
        </button>
      </div>

      {/* SEARCH BAR */}
      <input
        placeholder="🔍 Search student by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ ...inputStyle, width: "100%", maxWidth: "350px", marginBottom: "20px" }}
      />

      {/* STUDENTS TABLE */}
      <div style={{ overflowX: "auto", backgroundColor: "rgba(173, 18, 90, 0)", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ backgroundColor: "rgb(14, 30, 82)", borderBottom: "1px solid #e2e8f0" }}>
              <th style={thStyle}>#</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Class</th>
              <th style={thStyle}>Gender</th>
              <th style={thStyle}>Phone</th>
              <th style={thStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={s.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={tdStyle}>{i + 1}</td>
                <td style={{ ...tdStyle, fontWeight: "500" }}>{s.name}</td>
                <td style={tdStyle}>{s.class}</td>
                <td style={tdStyle}>{s.gender}</td>
                <td style={tdStyle}>{s.phone}</td>
                <td style={tdStyle}>
                  <button onClick={() => setViewStudent(s)} style={btnLight}>View</button>
                  <button onClick={() => editStudent(s)} style={btnLight}>Edit</button>
                  <button onClick={() => deleteStudent(s.id)} style={btnRed}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* STUDENT DETAILS PROFILE */}
      {viewStudent && (
        <div style={modalStyle}>
          <h3 style={{ marginTop: 0, fontSize: "18px", borderBottom: "1px solid #e2e8f0", paddingBottom: "10px" }}>
            📋 Student Details
          </h3>
          <p style={{ margin: "10px 0" }}><b>Name:</b> {viewStudent.name}</p>
          <p style={{ margin: "10px 0" }}><b>Class:</b> {viewStudent.class}</p>
          <p style={{ margin: "10px 0" }}><b>Gender:</b> {viewStudent.gender}</p>
          <p style={{ margin: "10px 0" }}><b>Phone:</b> {viewStudent.phone}</p>
          
          <button onClick={() => setViewStudent(null)} style={{ ...btnRed, marginTop: "15px", width: "100%" }}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}

/* --- STYLES (Inline Styles) --- */

const inputStyle = {
  padding: "10px 14px",
  borderRadius: "6px",
  border: "1px solid #e25aa5",
  fontSize: "14px",
  outline: "none", 
  fontFamily: "inherit",
  backgroundColor: "rgba(128, 93, 93, 0.03)"
};

const selectStyle = {
  ...inputStyle,
  cursor: "pointer"
};

const thStyle = {
  padding: "12px 16px",
  fontWeight: "600",
  fontSize: "14px",
  color: "#475569"
};

const tdStyle = {
  padding: "12px 16px",
  fontSize: "14px",
  color: "#334155"
};

/* Badhamada CSS-kooda */
const btnBase = {
  padding: "10px 16px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "14px",
  fontWeight: "500",
  fontFamily: "inherit",
  transition: "background-color 0.2s"
};

const btnGreen = { ...btnBase, backgroundColor: "#10b981", color: "#fff" }; 
const btnRed = { ...btnBase, backgroundColor: "#ef4444", color: "#fff", padding: "6px 12px", marginLeft: "5px" }; 
const btnBlue = { ...btnBase, backgroundColor: "#3b82f6", color: "#fff" }; 
const btnLight = { ...btnBase, backgroundColor: "#f1f5f9", color: "#1e293b", padding: "6px 12px", marginRight: "5px" };

/* Modal / Box style */
const modalStyle = {
  marginTop: "25px",
  padding: "20px",
  backgroundColor: "#1e14aae1",
  borderRadius: "8px",
  border: "1px solid #f01a28",
  boxShadow: "0 4px 6px -1px rgba(48, 17, 184, 0)",
  maxWidth: "400px"
};