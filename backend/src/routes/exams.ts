import { Router } from "express";
import prisma from "../lib/prisma";
import { authMiddleware, requireRole } from "../middleware/auth";

function calcGrade(score: number): string {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

async function teacherCanBulkExam(teacherName: string, className: string, subject: string) {
  const subjectRecord = await prisma.subject.findFirst({
    where: { teacher: teacherName, name: subject, className },
  });
  if (!subjectRecord) return false;

  const classStudents = await prisma.class.findMany({
    where: { teacherName, name: className },
    select: { studentName: true },
  });
  return classStudents.length > 0;
}

async function teacherCanManageExam(teacherName: string, studentId: number, subject: string) {
  const classes = await prisma.class.findMany({
    where: { teacherName },
    select: { studentName: true },
  });
  const studentNames = classes.map((c) => c.studentName);
  const student = await prisma.student.findFirst({
    where: { id: studentId, name: { in: studentNames } },
  });
  if (!student) return false;

  const subjectRecord = await prisma.subject.findFirst({
    where: { teacher: teacherName, name: subject },
  });
  return !!subjectRecord;
}

function formatExam(e: {
  id: number;
  studentId: number;
  subject: string;
  score: number;
  grade: string;
  examDate: Date;
  student: { name: string; class: string };
}) {
  return {
    id: e.id,
    studentId: e.studentId,
    studentName: e.student.name,
    studentClass: e.student.class,
    subject: e.subject,
    score: e.score,
    grade: e.grade,
    examDate: e.examDate,
  };
}

const router = Router();
router.use(authMiddleware);

router.get("/", async (req, res) => {
  try {
    const user = req.user!;

    if (user.role === "ADMIN") {
      const exams = await prisma.exam.findMany({
        include: { student: { select: { name: true, class: true } } },
        orderBy: { id: "asc" },
      });
      res.json(exams.map(formatExam));
      return;
    }

    if (user.role === "TEACHER" && user.teacherName) {
      const classes = await prisma.class.findMany({
        where: { teacherName: user.teacherName },
        select: { studentName: true },
      });
      const studentNames = classes.map((c) => c.studentName);
      const students = await prisma.student.findMany({
        where: { name: { in: studentNames } },
        select: { id: true },
      });
      const studentIds = students.map((s) => s.id);
      const subjects = await prisma.subject.findMany({
        where: { teacher: user.teacherName },
        select: { name: true },
      });
      const subjectNames = subjects.map((s) => s.name);

      const exams = await prisma.exam.findMany({
        where: {
          studentId: { in: studentIds },
          subject: { in: subjectNames },
        },
        include: { student: { select: { name: true, class: true } } },
        orderBy: { id: "asc" },
      });
      res.json(exams.map(formatExam));
      return;
    }

    if (user.role === "STUDENT" && user.studentId) {
      const exams = await prisma.exam.findMany({
        where: { studentId: user.studentId },
        include: { student: { select: { name: true, class: true } } },
        orderBy: { id: "asc" },
      });
      res.json(exams.map(formatExam));
      return;
    }

    res.status(403).json({ error: "Access denied" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch exams" });
  }
});

router.post("/bulk", requireRole("ADMIN", "TEACHER"), async (req, res) => {
  try {
    const user = req.user!;
    const { className, subject, scores } = req.body as {
      className: string;
      subject: string;
      scores: { studentId: number; score: number }[];
    };

    if (!className || !subject || !Array.isArray(scores) || scores.length === 0) {
      res.status(400).json({ error: "Class, subject, and scores are required" });
      return;
    }

    const validScores = scores.filter((s) => s.score !== undefined && s.score !== null && s.score !== "");

    if (validScores.length === 0) {
      res.status(400).json({ error: "Enter at least one student score" });
      return;
    }

    if (user.role === "TEACHER" && user.teacherName) {
      const allowed = await teacherCanBulkExam(user.teacherName, className, subject);
      if (!allowed) {
        res.status(403).json({ error: "You can only create exams for your class and subject" });
        return;
      }
    }

    for (const item of validScores) {
      const numScore = Number(item.score);
      if (numScore < 0 || numScore > 100) {
        res.status(400).json({ error: "All scores must be between 0 and 100" });
        return;
      }

      const student = await prisma.student.findFirst({
        where: { id: Number(item.studentId), class: className },
      });
      if (!student) {
        res.status(400).json({ error: `Student ${item.studentId} not found in ${className}` });
        return;
      }

      if (user.role === "TEACHER" && user.teacherName) {
        const inClass = await prisma.class.findFirst({
          where: { teacherName: user.teacherName, name: className, studentName: student.name },
        });
        if (!inClass) {
          res.status(403).json({ error: `${student.name} is not in your ${className} class` });
          return;
        }
      }
    }

    const created = await prisma.$transaction(
      validScores.map((item) =>
        prisma.exam.create({
          data: {
            studentId: Number(item.studentId),
            subject,
            score: Number(item.score),
            grade: calcGrade(Number(item.score)),
          },
          include: { student: { select: { name: true, class: true } } },
        })
      )
    );

    res.status(201).json({
      message: `${created.length} exams created`,
      exams: created.map(formatExam),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create bulk exams" });
  }
});

router.post("/", requireRole("ADMIN", "TEACHER"), async (req, res) => {
  try {
    const user = req.user!;
    const { studentId, subject, score } = req.body;

    if (!studentId || !subject || score === undefined) {
      res.status(400).json({ error: "All fields are required" });
      return;
    }

    const numScore = Number(score);
    if (numScore < 0 || numScore > 100) {
      res.status(400).json({ error: "Score must be between 0 and 100" });
      return;
    }

    if (user.role === "TEACHER" && user.teacherName) {
      const allowed = await teacherCanManageExam(user.teacherName, Number(studentId), subject);
      if (!allowed) {
        res.status(403).json({ error: "You can only create exams for your students and subjects" });
        return;
      }
    }

    const exam = await prisma.exam.create({
      data: { studentId: Number(studentId), subject, score: numScore, grade: calcGrade(numScore) },
      include: { student: { select: { name: true, class: true } } },
    });
    res.status(201).json(formatExam(exam));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create exam" });
  }
});

router.delete("/:id", requireRole("ADMIN", "TEACHER"), async (req, res) => {
  try {
    const user = req.user!;
    const id = Number(req.params.id);

    if (user.role === "TEACHER" && user.teacherName) {
      const exam = await prisma.exam.findUnique({
        where: { id },
        include: { student: { select: { name: true } } },
      });
      if (!exam) {
        res.status(404).json({ error: "Exam not found" });
        return;
      }
      const allowed = await teacherCanManageExam(user.teacherName, exam.studentId, exam.subject);
      if (!allowed) {
        res.status(403).json({ error: "You can only delete your own exams" });
        return;
      }
    }

    await prisma.exam.delete({ where: { id } });
    res.json({ message: "Exam deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete exam" });
  }
});

export default router;
