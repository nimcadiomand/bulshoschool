import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { Teacher } from "../types";
import { colors, pageStyles } from "../styles/theme";

export default function Teachers() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("Male");
  const [periods, setPeriods] = useState("");
  const [ratePerPeriod, setRatePerPeriod] = useState("15");
  const [search, setSearch] = useState("");
  const [viewTeacher, setViewTeacher] = useState<Teacher | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const loadTeachers = async () => {
    try {
      setTeachers(await api.getTeachers());
    } catch {
      alert("Failed to load teachers. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadTeachers(); }, []);

  const saveTeacher = async () => {
    if (!name || !subject || !phone || !periods || !ratePerPeriod) {
      alert("Please fill in all fields!");
      return;
    }
    const data = { name, subject, phone, gender, periods: Number(periods), ratePerPeriod: Number(ratePerPeriod) };
    try {
      if (editId) {
        await api.updateTeacher(editId, data);
        setEditId(null);
      } else {
        await api.createTeacher(data);
      }
      await loadTeachers();
      setName(""); setSubject(""); setPhone(""); setGender("Male");
      setPeriods(""); setRatePerPeriod("15");
    } catch {
      alert("Failed to save teacher");
    }
  };

  const deleteTeacher = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this teacher?")) return;
    try {
      await api.deleteTeacher(id);
      setTeachers(teachers.filter((t) => t.id !== id));
      if (viewTeacher?.id === id) setViewTeacher(null);
    } catch {
      alert("Failed to delete teacher");
    }
  };

  const editTeacher = (teacher: Teacher) => {
    setName(teacher.name);
    setSubject(teacher.subject);
    setPhone(teacher.phone);
    setGender(teacher.gender);
    setPeriods(teacher.periods.toString());
    setRatePerPeriod(teacher.ratePerPeriod.toString());
    setEditId(teacher.id);
  };

  const filtered = teachers.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div style={pageStyles.container}>Loading teachers...</div>;

  return (
    <div style={pageStyles.container}>
      <h1 style={pageStyles.title}>🎓 Teachers Management</h1>

      <div style={pageStyles.formRow}>
        <input style={pageStyles.input} placeholder="Teacher Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input style={pageStyles.input} placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
        <select style={pageStyles.select} value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input style={pageStyles.input} placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input type="number" style={pageStyles.input} placeholder="Periods Taught" value={periods} onChange={(e) => setPeriods(e.target.value)} />
        <input type="number" style={pageStyles.input} placeholder="Rate per Period ($)" value={ratePerPeriod} onChange={(e) => setRatePerPeriod(e.target.value)} />
        <button onClick={saveTeacher} style={pageStyles.btnPrimary(!!editId)}>
          {editId ? "Save Data" : "Add Teacher"}
        </button>
      </div>

      <input style={pageStyles.searchInput} placeholder="🔍 Search teacher by name..." value={search} onChange={(e) => setSearch(e.target.value)} />

      <table style={pageStyles.table}>
        <thead>
          <tr>
            <th style={{ ...pageStyles.th, width: "5%" }}>#</th>
            <th style={pageStyles.th}>Name</th>
            <th style={pageStyles.th}>Subject</th>
            <th style={pageStyles.th}>Periods</th>
            <th style={pageStyles.th}>Rate</th>
            <th style={pageStyles.th}>Total Salary</th>
            <th style={pageStyles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr><td colSpan={7} style={{ ...pageStyles.td, textAlign: "center", color: colors.textMuted }}>No teachers found.</td></tr>
          ) : (
            filtered.map((teacher, i) => (
              <tr key={teacher.id}>
                <td style={pageStyles.td}>{i + 1}</td>
                <td style={pageStyles.td}><b>{teacher.name}</b></td>
                <td style={pageStyles.td}>{teacher.subject}</td>
                <td style={pageStyles.td}>{teacher.periods} periods</td>
                <td style={pageStyles.td}>${teacher.ratePerPeriod}</td>
                <td style={{ ...pageStyles.td, color: colors.success, fontWeight: "600" }}>
                  ${teacher.periods * teacher.ratePerPeriod}
                </td>
                <td style={pageStyles.td}>
                  <button style={pageStyles.btnAction} onClick={() => setViewTeacher(teacher)}>View</button>
                  <button style={pageStyles.btnAction} onClick={() => editTeacher(teacher)}>Edit</button>
                  <button style={pageStyles.btnDelete} onClick={() => deleteTeacher(teacher.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {viewTeacher && (
        <div style={pageStyles.card}>
          <h3 style={{ marginTop: 0, color: colors.success }}>ℹ️ Teacher Details & Payroll</h3>
          <p><b>Name:</b> {viewTeacher.name}</p>
          <p><b>Subject:</b> {viewTeacher.subject}</p>
          <p><b>Gender:</b> {viewTeacher.gender}</p>
          <p><b>Phone:</b> {viewTeacher.phone}</p>
          <p><b>Total Periods:</b> {viewTeacher.periods}</p>
          <p><b>Rate per Period:</b> ${viewTeacher.ratePerPeriod}</p>
          <p style={{ color: colors.success }}><b>Calculated Salary:</b> ${viewTeacher.periods * viewTeacher.ratePerPeriod}</p>
          <button style={{ ...pageStyles.btnAction, marginTop: "15px" }} onClick={() => setViewTeacher(null)}>Close Details</button>
        </div>
      )}
    </div>
  );
}
