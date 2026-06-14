import { useEffect, useMemo, useState } from "react";
import { api } from "../api/client";
import type { Exam, Student, Subject } from "../types";
import { getUser } from "../lib/auth";
import { colors, pageStyles } from "../styles/theme";

export default function Exams() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [studentId, setStudentId] = useState("");
  const [subject, setSubject] = useState("");
  const [score, setScore] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [bulkClass, setBulkClass] = useState("");
  const [bulkSubject, setBulkSubject] = useState("");
  const [bulkScores, setBulkScores] = useState<Record<number, string>>({});
  const [bulkSaving, setBulkSaving] = useState(false);
  const [applyAllScore, setApplyAllScore] = useState("");

  const user = getUser();
  const isAdmin = user?.role === "ADMIN";
  const isTeacher = user?.role === "TEACHER";
  const canCreate = isAdmin || isTeacher;

  const classOptions = useMemo(
    () => Array.from(new Set(subjects.map((s) => s.className))).sort(),
    [subjects]
  );

  const subjectOptions = Array.from(new Set(subjects.map((s) => s.name)));

  const bulkSubjectOptions = useMemo(() => {
    if (!bulkClass) return [];
    return Array.from(
      new Set(subjects.filter((s) => s.className === bulkClass).map((s) => s.name))
    );
  }, [subjects, bulkClass]);

  const bulkStudents = useMemo(() => {
    if (!bulkClass) return [];
    return students.filter((s) => s.class === bulkClass).sort((a, b) => a.name.localeCompare(b.name));
  }, [students, bulkClass]);

  const loadData = async () => {
    try {
      const examsData = await api.getExams();
      setExams(examsData);
      if (canCreate) {
        const [studentsData, subjectsData] = await Promise.all([
          api.getStudents(),
          api.getSubjects(),
        ]);
        setStudents(studentsData);
        setSubjects(subjectsData);
      }
    } catch {
      alert("Failed to load exams");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  useEffect(() => {
    setBulkSubject("");
    setBulkScores({});
    setApplyAllScore("");
  }, [bulkClass]);

  useEffect(() => {
    setBulkScores({});
    setApplyAllScore("");
  }, [bulkSubject]);

  const createExam = async () => {
    if (!studentId || !subject || !score) {
      alert("Please fill in all fields");
      return;
    }
    setSaving(true);
    try {
      const created = await api.createExam({
        studentId: Number(studentId),
        subject,
        score: Number(score),
      });
      setExams([...exams, created]);
      setStudentId("");
      setSubject("");
      setScore("");
      alert("Exam created successfully!");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to create exam");
    } finally {
      setSaving(false);
    }
  };

  const updateBulkScore = (id: number, value: string) => {
    setBulkScores((prev) => ({ ...prev, [id]: value }));
  };

  const applyScoreToAll = () => {
    if (!applyAllScore) return;
    const next: Record<number, string> = {};
    bulkStudents.forEach((s) => { next[s.id] = applyAllScore; });
    setBulkScores(next);
  };

  const createBulkExams = async () => {
    if (!bulkClass || !bulkSubject) {
      alert("Select class and subject");
      return;
    }

    const scores = bulkStudents
      .filter((s) => bulkScores[s.id] !== undefined && bulkScores[s.id] !== "")
      .map((s) => ({ studentId: s.id, score: Number(bulkScores[s.id]) }));

    if (scores.length === 0) {
      alert("Enter scores for at least one student");
      return;
    }

    setBulkSaving(true);
    try {
      const result = await api.createBulkExams({
        className: bulkClass,
        subject: bulkSubject,
        scores,
      });
      setExams([...exams, ...result.exams]);
      setBulkScores({});
      setApplyAllScore("");
      alert(result.message);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to create exams");
    } finally {
      setBulkSaving(false);
    }
  };

  const deleteExam = async (id: number) => {
    if (!window.confirm("Delete this exam?")) return;
    try {
      await api.deleteExam(id);
      setExams(exams.filter((e) => e.id !== id));
    } catch {
      alert("Failed to delete exam");
    }
  };

  if (loading) return <div style={pageStyles.container}>Loading exams...</div>;

  const boxStyle = {
    marginBottom: "28px",
    padding: "20px",
    background: colors.bgCard,
    borderRadius: "10px",
    border: `1px solid ${colors.border}`,
  };

  return (
    <div style={pageStyles.container}>
      <h1 style={pageStyles.title}>📝 Exams</h1>
      <p style={{ color: colors.textMuted, marginBottom: "20px" }}>
        {isAdmin && "Manage all exam records"}
        {isTeacher && "Create exams for one student or entire class"}
        {user?.role === "STUDENT" && "Your exam schedule and scores"}
      </p>

      {canCreate && (
        <>
          <div style={boxStyle}>
            <h3 style={{ margin: "0 0 16px", fontSize: "16px", color: colors.text }}>➕ Single Exam</h3>
            <div style={pageStyles.formRow}>
              <select style={{ ...pageStyles.select, flex: "1", minWidth: "180px" }} value={studentId} onChange={(e) => setStudentId(e.target.value)}>
                <option value="">Select Student</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>{s.name} — {s.class}</option>
                ))}
              </select>
              <select style={{ ...pageStyles.select, flex: "1", minWidth: "160px" }} value={subject} onChange={(e) => setSubject(e.target.value)}>
                <option value="">Select Subject</option>
                {subjectOptions.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              <input type="number" min="0" max="100" placeholder="Score" style={{ ...pageStyles.input, maxWidth: "120px", flex: "none" }} value={score} onChange={(e) => setScore(e.target.value)} />
              <button style={pageStyles.btnPrimary()} onClick={createExam} disabled={saving}>
                {saving ? "Saving..." : "Add Exam"}
              </button>
            </div>
          </div>

          <div style={boxStyle}>
            <h3 style={{ margin: "0 0 16px", fontSize: "16px", color: colors.text }}>📋 Bulk Create — All Students by Class & Subject</h3>
            <div style={{ ...pageStyles.formRow, marginBottom: "16px" }}>
              <select style={{ ...pageStyles.select, flex: "1" }} value={bulkClass} onChange={(e) => setBulkClass(e.target.value)}>
                <option value="">Select Class</option>
                {classOptions.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <select style={{ ...pageStyles.select, flex: "1" }} value={bulkSubject} onChange={(e) => setBulkSubject(e.target.value)} disabled={!bulkClass}>
                <option value="">Select Subject</option>
                {bulkSubjectOptions.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              <input type="number" min="0" max="100" placeholder="Score for all" style={{ ...pageStyles.input, maxWidth: "120px", flex: "none" }} value={applyAllScore} onChange={(e) => setApplyAllScore(e.target.value)} disabled={bulkStudents.length === 0} />
              <button style={{ ...pageStyles.btnAction, flex: "none" }} onClick={applyScoreToAll} disabled={!applyAllScore || bulkStudents.length === 0}>
                Apply to All
              </button>
            </div>

            {bulkClass && bulkSubject && bulkStudents.length > 0 ? (
              <>
                <table style={{ ...pageStyles.table, marginBottom: "16px" }}>
                  <thead>
                    <tr>
                      <th style={pageStyles.th}>#</th>
                      <th style={pageStyles.th}>Student</th>
                      <th style={pageStyles.th}>Class</th>
                      <th style={pageStyles.th}>Score (0-100)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bulkStudents.map((s, i) => (
                      <tr key={s.id}>
                        <td style={pageStyles.td}>{i + 1}</td>
                        <td style={pageStyles.td}>{s.name}</td>
                        <td style={pageStyles.td}>{s.class}</td>
                        <td style={pageStyles.td}>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            placeholder="Score"
                            style={{ ...pageStyles.input, maxWidth: "100px", padding: "8px 10px" }}
                            value={bulkScores[s.id] ?? ""}
                            onChange={(e) => updateBulkScore(s.id, e.target.value)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button style={pageStyles.btnPrimary()} onClick={createBulkExams} disabled={bulkSaving}>
                  {bulkSaving ? "Creating..." : `Create ${bulkStudents.length} Exams for ${bulkClass} — ${bulkSubject}`}
                </button>
              </>
            ) : bulkClass && bulkSubject ? (
              <p style={{ color: colors.textMuted, margin: 0 }}>No students found in {bulkClass}</p>
            ) : (
              <p style={{ color: colors.textMuted, margin: 0 }}>Select a class and subject to load students</p>
            )}
          </div>
        </>
      )}

      <h3 style={{ margin: "0 0 12px", fontSize: "16px", color: colors.text }}>All Exams</h3>
      <table style={pageStyles.table}>
        <thead>
          <tr>
            <th style={pageStyles.th}>#</th>
            {user?.role !== "STUDENT" && <th style={pageStyles.th}>Student</th>}
            <th style={pageStyles.th}>Class</th>
            <th style={pageStyles.th}>Subject</th>
            <th style={pageStyles.th}>Score</th>
            <th style={pageStyles.th}>Grade</th>
            <th style={pageStyles.th}>Date</th>
            {canCreate && <th style={pageStyles.th}>Action</th>}
          </tr>
        </thead>
        <tbody>
          {exams.length === 0 ? (
            <tr>
              <td colSpan={8} style={{ ...pageStyles.td, textAlign: "center", color: colors.textMuted }}>
                No exams found
              </td>
            </tr>
          ) : (
            exams.map((e, i) => (
              <tr key={e.id}>
                <td style={pageStyles.td}>{i + 1}</td>
                {user?.role !== "STUDENT" && <td style={pageStyles.td}>{e.studentName}</td>}
                <td style={pageStyles.td}>{e.studentClass}</td>
                <td style={pageStyles.td}>{e.subject}</td>
                <td style={{ ...pageStyles.td, fontWeight: 600 }}>{e.score}%</td>
                <td style={{ ...pageStyles.td, color: gradeColor(e.grade), fontWeight: 600 }}>{e.grade}</td>
                <td style={pageStyles.td}>{new Date(e.examDate).toLocaleDateString()}</td>
                {canCreate && (
                  <td style={pageStyles.td}>
                    <button style={pageStyles.btnDelete} onClick={() => deleteExam(e.id)}>Delete</button>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function gradeColor(grade: string): string {
  if (grade === "A") return colors.success;
  if (grade === "B") return colors.primary;
  if (grade === "C") return colors.warning;
  return colors.danger;
}
